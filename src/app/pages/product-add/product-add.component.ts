import { Component, NO_ERRORS_SCHEMA, ChangeDetectorRef } from "@angular/core";
import { NgIf } from "@angular/common";
import { RouterExtensions, NativeScriptFormsModule } from "@nativescript/angular";
import { ProductService } from "../../services/product.service";

@Component({
  selector: "ns-product-add",
  standalone: true,
  imports: [NgIf, NativeScriptFormsModule],
  templateUrl: "./product-add.component.html",
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProductAddComponent {
  title = "";
  description = "";
  code = "";

  saving = false;

  constructor(
    private productService: ProductService,
    private router: RouterExtensions,
    private cdr: ChangeDetectorRef
  ) {}

  back(): void {
    this.router.back();
  }

  save(): void {
    if (!this.title.trim()) {
      alert("Введите Title");
      return;
    }
    if (!this.code.trim()) {
      alert("Введите Code");
      return;
    }

    this.saving = true;
    this.cdr.detectChanges();

    this.productService
      .addProduct({
        title: this.title.trim(),
        description: this.description.trim(),
        code: this.code.trim(),
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.cdr.detectChanges();
          alert("Saved ✅");
          this.router.navigate(["/products"], { clearHistory: true });
        },
        error: (e) => {
          console.log("ADD ERROR:", e);
          this.saving = false;
          this.cdr.detectChanges();
          alert("Ошибка сохранения (см. терминал)");
        },
      });
  }
}
