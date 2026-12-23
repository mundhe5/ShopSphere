import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';

@Component({
 selector:'app-home', standalone:true, imports:[RouterLink, ProductCardComponent],
 template:`<section class="hero-section"><div class="container hero-grid">
  <div class="hero-copy"><div class="eyebrow"><span></span> THE ART OF EVERYDAY DISCOVERY</div>
   <h1>Find your<br><em>kind of</em> <span>wonder.</span></h1>
   <p>Thoughtful picks, little luxuries and everyday essentials — all in one lovely place.</p>
   <div class="hero-actions"><a routerLink="/shop" class="btn-primary-custom">Explore the edit <i class="bi bi-arrow-up-right"></i></a><a routerLink="/shop" class="text-link">See what's new <i class="bi bi-arrow-right"></i></a></div>
   <div class="hero-proof"><div class="avatar-stack"><b>J</b><b>M</b><b>A</b></div><span><strong>4.9/5</strong> from happy shoppers</span></div>
  </div>
  <div class="hero-art"><div class="hero-image-main"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=90" alt="Curated fashion collection"></div>
   <div class="floating-note"><span class="note-icon">✳</span><div><b>Curated with care</b><small>Only the good stuff.</small></div></div>
   <div class="hero-sticker">THE<br>GOOD<br>EDIT <span>↗</span></div>
  </div>
 </div></section>
 <section class="trust-strip"><div class="container trust-grid"><span><i class="bi bi-box-seam"></i> Thoughtful curation</span><span><i class="bi bi-truck"></i> Free shipping over ₹2,999</span><span><i class="bi bi-arrow-repeat"></i> Easy 7-day returns</span><span><i class="bi bi-shield-check"></i> Secure checkout demo</span></div></section>
 <section class="section-pad container"><div class="section-heading"><div><div class="eyebrow">A WORLD OF GOOD FINDS</div><h2>Browse by <em>mood.</em></h2></div><a routerLink="/shop" class="text-link">All categories <i class="bi bi-arrow-up-right"></i></a></div>
  <div class="category-grid">
   <a class="category-tile cat-fashion" routerLink="/shop" [queryParams]="{category:'Fashion'}"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=85" alt="Fashion"><span>01 / STYLE</span><h3>Fashion</h3><i class="bi bi-arrow-up-right"></i></a>
   <a class="category-tile cat-tech" routerLink="/shop" [queryParams]="{category:'Electronics'}"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=85" alt="Electronics"><span>02 / INNOVATION</span><h3>Tech & gadgets</h3><i class="bi bi-arrow-up-right"></i></a>
   <a class="category-tile cat-home" routerLink="/shop" [queryParams]="{category:'Home & Living'}"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85" alt="Home living"><span>03 / SLOW LIVING</span><h3>Home & living</h3><i class="bi bi-arrow-up-right"></i></a>
   <a class="category-tile cat-beauty" routerLink="/shop" [queryParams]="{category:'Beauty'}"><img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85" alt="Beauty"><span>04 / SELF CARE</span><h3>Beauty</h3><i class="bi bi-arrow-up-right"></i></a>
  </div>
 </section>
 <section class="featured-band"><div class="container featured-inner"><div><div class="eyebrow light-eyebrow">THE WEEKEND EDIT · VOL. 04</div><h2>Little upgrades.<br><em>Big joy.</em></h2><p>Meet the pieces that make the everyday feel a little more extraordinary.</p><a routerLink="/shop" class="btn-light-custom">Explore the edit <i class="bi bi-arrow-up-right"></i></a></div><div class="featured-photo"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&q=90" alt="Weekend collection"></div><span class="featured-orbit">A GOOD<br>THING.</span></div></section>
 <section class="section-pad container"><div class="section-heading"><div><div class="eyebrow">THE CROWD FAVOURITES</div><h2>Loved for a <em>reason.</em></h2><p class="section-subtitle">The pieces everyone keeps coming back for.</p></div><a routerLink="/shop" class="text-link">Shop all products <i class="bi bi-arrow-up-right"></i></a></div>
  <div class="product-grid">@for(product of shop.products().slice(0,4); track product.id){<app-product-card [product]="product"/>}</div>
 </section>
 <section class="quote-section"><div class="container quote-inner"><span class="quote-mark">“</span><p>Shopping should feel less like searching, and more like <em>finding.</em></p><span class="quote-caption">THE SHOPSPHERE POINT OF VIEW</span></div></section>
 <section class="section-pad container"><div class="newsletter"><div><div class="eyebrow">A NOTE FROM US</div><h2>Good things<br>come to your <em>inbox.</em></h2><p>New finds, thoughtful edits and a little inspiration. No noise.</p></div><form (submit)="subscribe($event)"><label for="newsletterEmail">YOUR EMAIL ADDRESS</label><div class="newsletter-field"><input id="newsletterEmail" type="email" placeholder="you@example.com" required><button type="submit"><i class="bi bi-arrow-right"></i></button></div><small>{{subscribed ? 'Thanks for joining the good list!' : 'By subscribing, you agree to receive occasional updates.'}}</small></form></div></section>`
})
export class HomeComponent {
 shop=inject(ShopService); subscribed=false;
 subscribe(event:Event){event.preventDefault();this.subscribed=true;}
}