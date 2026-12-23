import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
@Component({
 selector:'app-wishlist',standalone:true,imports:[RouterLink,ProductCardComponent],
 template:`<section class="container section-pad"><div class="eyebrow">SAVED FOR A GOOD DAY</div><h1>Your wishlist<span>.</span></h1><p class="section-subtitle">All the things you've got your eye on.</p>@if(items.length){<div class="product-grid wishlist-grid">@for(p of items;track p.id){<app-product-card [product]="p"/>}</div>}@else{<div class="empty-state"><i class="bi bi-heart"></i><h3>A little room for things you love.</h3><p>Tap the heart on anything that catches your eye.</p><a routerLink="/shop" class="btn-primary-custom">Explore products</a></div>}</section>`
})
export class WishlistComponent {shop=inject(ShopService);items=this.shop.products().filter(p=>this.shop.wishlist().includes(p.id));}