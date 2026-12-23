import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';

@Component({
  selector: 'app-navbar', standalone: true, imports: [RouterLink, RouterLinkActive],
  template: `
  <div class="announcement">A little something special — complimentary shipping on orders over ₹2,999 <span>✦</span></div>
  <header class="site-header">
    <div class="nav-wrap container">
      <a class="brand" routerLink="/"><span class="brand-mark">s.</span> shop<span>sphere</span></a>
      <nav class="desktop-nav">
        <a routerLink="/" [routerLinkActiveOptions]="{exact:true}" routerLinkActive="active">Home</a>
        <a routerLink="/shop" routerLinkActive="active">Discover</a>
        <a routerLink="/shop" [queryParams]="{category:'Fashion'}">Fashion</a>
        <a routerLink="/shop" [queryParams]="{category:'Home & Living'}">Home & Living</a>
      </nav>
      <div class="nav-actions">
        <a routerLink="/shop" class="icon-action" aria-label="Search"><i class="bi bi-search"></i></a>
        <a routerLink="/wishlist" class="icon-action" aria-label="Wishlist"><i class="bi bi-heart"></i><small>{{shop.wishlist().length}}</small></a>
        <a routerLink="/login" class="icon-action account-link"><i class="bi bi-person"></i></a>
        <a routerLink="/cart" class="cart-link"><i class="bi bi-bag"></i><span>Bag</span><b>{{shop.cartCount()}}</b></a>
        <button class="mobile-menu" (click)="menuOpen = !menuOpen" aria-label="Toggle menu"><i class="bi bi-list"></i></button>
      </div>
    </div>
    @if (menuOpen) {
      <div class="mobile-nav">
        <a routerLink="/" (click)="menuOpen=false">Home</a><a routerLink="/shop" (click)="menuOpen=false">Discover</a>
        <a routerLink="/wishlist" (click)="menuOpen=false">Wishlist</a><a routerLink="/orders" (click)="menuOpen=false">My Orders</a>
      </div>
    }
  </header>`
})
export class NavbarComponent {
  shop = inject(ShopService);
  menuOpen = false;
}