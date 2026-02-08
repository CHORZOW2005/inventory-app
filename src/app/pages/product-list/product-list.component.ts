import { Component, OnDestroy, OnInit, NO_ERRORS_SCHEMA, ChangeDetectorRef } from "@angular/core";
import { NgIf, NgFor } from "@angular/common";
import { RouterExtensions } from "@nativescript/angular";
import { Subscription } from "rxjs";
import { ProductService } from "../../services/product.service";
import { Product } from "../../models/product";

@Component({
  selector: "ns-product-list",
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: "./product-list.component.html",
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  loading = true;

  private sub?: Subscription;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
    private router: RouterExtensions
  ) {}

  ngOnInit(): void {
    // подписка на общий список
    this.sub = this.productService.products$.subscribe((list) => {
      this.products = list ?? [];
      this.loading = false;
      this.cdr.detectChanges();
    });

    // загрузка (подмешает localAdded автоматически)
    this.loading = true;
    this.cdr.detectChanges();
    this.productService.fetchProducts().subscribe({
      error: () => {
        alert("Ошибка загрузки товаров");
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  goAdd(): void {
    this.router.navigate(["/add"]);
  }
}
