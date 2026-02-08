import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, map, Observable, tap } from "rxjs";
import { Product } from "../models/product";

@Injectable({ providedIn: "root" })
export class ProductService {
  private baseUrl = "https://dummyjson.com";

  // локально добавленные (dummyjson их не хранит)
  private localAdded: Product[] = [];

  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Всегда подмешиваем localAdded сверху
  fetchProducts(): Observable<Product[]> {
    return this.http.get<any>(`${this.baseUrl}/products`).pipe(
      map((res) =>
        (res?.products ?? []).map((p: any) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          code: String(p.id),
          status: "OK" as const,
        }))
      ),
      tap((serverList) => {
        const merged = [...this.localAdded, ...(serverList ?? [])];
        this.productsSubject.next(merged);
      })
    );
  }

  addProduct(dto: { title: string; description?: string; code: string }): Observable<any> {
    // создаём локальный товар, который ТОЧНО будет виден в списке
    const localProduct: Product = {
      id: Date.now(),
      title: dto.title,
      description: dto.description ?? "",
      code: dto.code,
      status: "NEW",
    };

    return this.http
      .post<any>(`${this.baseUrl}/products/add`, {
        title: dto.title,
        description: dto.description ?? "",
      })
      .pipe(
        tap(() => {
          // сохраняем локально и обновляем общий список
          this.localAdded = [localProduct, ...this.localAdded];
          const current = this.productsSubject.value ?? [];
          this.productsSubject.next([localProduct, ...current]);
        })
      );
  }
}
