
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  template: `
    @if (product) {
      <section class="container detail-page section-pad-sm">

        <div class="breadcrumb">
          <a routerLink="/">Home</a> /
          <a routerLink="/shop">Shop</a> /
          {{ product.name }}
        </div>

        <div class="detail-grid">
          <div class="detail-image">
            <img [src]="product.image" [alt]="product.name">
          </div>

          <div class="detail-copy">
            <div class="eyebrow">
              {{ product.category }} · SHOPSPHERE EDIT
            </div>

            <h1>{{ product.name }}</h1>

            <div class="detail-rating">
              <span>★★★★★</span>
              {{ product.rating }}
              <small>({{ product.reviews }} reviews)</small>
            </div>

            <div class="detail-price">
              ₹{{ product.price.toLocaleString('en-IN') }}

              @if (product.oldPrice) {
                <del>
                  ₹{{ product.oldPrice.toLocaleString('en-IN') }}
                </del>
              }
            </div>

            <p>{{ product.description }}</p>

            <div class="stock-note">
              <i class="bi bi-check-circle-fill"></i>
              In stock — ready to find a new home
            </div>

            <div class="detail-actions">
              <button
                class="btn-primary-custom"
                (click)="shop.addToCart(product)">
                <i class="bi bi-bag-plus"></i>
                Add to bag
              </button>

              <button
                class="round-outline"
                (click)="shop.toggleWishlist(product)">
                <i
                  [class]="shop.isWishlisted(product.id)
                    ? 'bi bi-heart-fill'
                    : 'bi bi-heart'">
                </i>
              </button>
            </div>

            <div class="detail-perks">
              <span>
                <i class="bi bi-truck"></i>
                Delivery in 3–6 days
              </span>

              <span>
                <i class="bi bi-arrow-repeat"></i>
                Easy 7-day returns
              </span>
            </div>

            <div class="detail-description">
              <h5>A little more about it</h5>
              <p>
                {{ product.description }}
                Carefully selected by the ShopSphere team for quality,
                thoughtful details and everyday usefulness.
              </p>
            </div>
          </div>
        </div>

        <div class="section-heading related-heading">
          <div>
            <div class="eyebrow">MORE TO LOVE</div>
            <h2>You may also <em>like.</em></h2>
          </div>

          <a routerLink="/shop" class="text-link">
            View all <i class="bi bi-arrow-up-right"></i>
          </a>
        </div>

        <div class="product-grid">
          @for (p of relatedProducts; track p.id) {
            <app-product-card [product]="p" />
          }
        </div>

      </section>
    } @else {
      <div class="empty-state">
        <h3>We couldn't find that product.</h3>
        <a routerLink="/shop" class="btn-primary-custom">
          Back to shop
        </a>
      </div>
    }
  `
})
export class ProductDetailComponent {

  shop = inject(ShopService);

  private route = inject(ActivatedRoute);

  product = this.shop.products().find(
    p => p.id === Number(this.route.snapshot.paramMap.get('id'))
  );

  relatedProducts = this.shop.products()
    .filter(p => p.id !== this.product?.id)
    .slice(0, 4);
}
