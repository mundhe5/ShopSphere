import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { ShopService } from '../../core/services/shop.service';

@Component({
 selector:'app-product-card', standalone:true, imports:[RouterLink],
 template:`<article class="product-card">
  <div class="product-image-wrap">
   <a [routerLink]="['/product', product.id]" class="product-image"><img [src]="product.image" [alt]="product.name" loading="lazy"></a>
   @if(product.badge){<span class="product-badge">{{product.badge}}</span>}
   <button class="wish-btn" [class.selected]="shop.isWishlisted(product.id)" (click)="shop.toggleWishlist(product)" [attr.aria-label]="'Toggle wishlist for '+product.name"><i [class]="shop.isWishlisted(product.id) ? 'bi bi-heart-fill':'bi bi-heart'"></i></button>
   <button class="quick-add" (click)="shop.addToCart(product)"><i class="bi bi-bag-plus"></i> Quick add</button>
  </div>
  <div class="product-info"><span class="product-category">{{product.category}}</span>
   <a class="product-name" [routerLink]="['/product',product.id]">{{product.name}}</a>
   <div class="product-rating"><span>★</span> {{product.rating}} <small>({{product.reviews}})</small></div>
   <div class="product-price"><strong>₹{{product.price.toLocaleString('en-IN')}}</strong>@if(product.oldPrice){<del>₹{{product.oldPrice.toLocaleString('en-IN')}}</del>}</div>
  </div>
 </article>`
})
export class ProductCardComponent {
 @Input({required:true}) product!: Product;
 shop = inject(ShopService);
}