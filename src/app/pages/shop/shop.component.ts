import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
 selector:'app-shop',standalone:true,imports:[FormsModule,RouterLink,ProductCardComponent],
 template:`<section class="page-hero"><div class="container"><div class="eyebrow">THE SHOPSPHERE COLLECTION</div><h1>Good things,<br><em>gathered here.</em></h1><p>Explore considered pieces for every corner of your life.</p></div></section>
 <section class="container shop-layout section-pad-sm"><aside class="filter-panel"><div class="filter-title">Refine your search <button (click)="clear()">Clear all</button></div>
  <label class="filter-label">SEARCH</label><input class="form-control search-input" [(ngModel)]="search" placeholder="Find something lovely...">
  <label class="filter-label">CATEGORIES</label><div class="filter-options"><button [class.chosen]="category==='All'" (click)="category='All'">All products <span>{{shop.products().length}}</span></button>@for(c of categories;track c){<button [class.chosen]="category===c" (click)="category=c">{{c}}</button>}</div>
  <label class="filter-label">PRICE RANGE</label><input type="range" class="form-range" min="500" max="20000" step="500" [(ngModel)]="maxPrice"><div class="range-values"><span>₹500</span><b>₹{{maxPrice.toLocaleString('en-IN')}}</b></div>
  <label class="filter-label">MINIMUM RATING</label><select class="form-select" [(ngModel)]="minRating"><option [ngValue]="0">Any rating</option><option [ngValue]="4">4 stars & up</option><option [ngValue]="4.5">4.5 stars & up</option></select>
 </aside><div class="shop-results"><div class="results-toolbar"><div><span class="eyebrow">MADE FOR YOUR EVERYDAY</span><h2>{{category==='All'?'All products':category}}</h2><small>{{filtered().length}} thoughtfully selected pieces</small></div><select class="form-select sort-select" [(ngModel)]="sort"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div>
  @if(filtered().length){<div class="product-grid shop-product-grid">@for(product of filtered();track product.id){<app-product-card [product]="product"/>}</div>}@else{<div class="empty-state"><i class="bi bi-search"></i><h3>No finds just yet.</h3><p>Try changing your filters or search terms.</p><button class="btn-primary-custom" (click)="clear()">Clear filters</button></div>}
 </div></section>`
})
export class ShopComponent {
 shop=inject(ShopService); route=inject(ActivatedRoute);
 search='';category='All';maxPrice=20000;minRating=0;sort='featured';
 categories=['Electronics','Fashion','Home & Living','Beauty','Accessories','Sports'];
 constructor(){this.route.queryParamMap.subscribe(p=>{this.category=p.get('category')||'All';});}
 filtered=computed(()=>{let list=this.shop.products().filter(p=>(this.category==='All'||p.category===this.category)&&p.name.toLowerCase().includes(this.search.toLowerCase())&&p.price<=this.maxPrice&&p.rating>=this.minRating);if(this.sort==='low')list.sort((a,b)=>a.price-b.price);if(this.sort==='high')list.sort((a,b)=>b.price-a.price);if(this.sort==='rating')list.sort((a,b)=>b.rating-a.rating);return list;});
 clear(){this.search='';this.category='All';this.maxPrice=20000;this.minRating=0;this.sort='featured';}
}