import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
 selector:'app-footer', standalone:true, imports:[RouterLink],
 template:`<footer class="footer"><div class="container"><div class="footer-top">
  <div class="footer-brand"><a class="brand light" routerLink="/"><span class="brand-mark">s.</span> shop<span>sphere</span></a><p>Good finds. Great feelings. A more thoughtful way to discover the things you love.</p>
  <div class="socials"><a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a><a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a></div></div>
  <div><h6>Explore</h6><a routerLink="/shop">Shop all</a><a routerLink="/shop">New arrivals</a><a routerLink="/wishlist">Wishlist</a></div>
  <div><h6>Customer care</h6><a routerLink="/orders">Track an order</a><a routerLink="/login">My account</a><a href="mailto:hello@shopsphere.example">Contact us</a></div>
  <div><h6>Stay in the loop</h6><p>Fresh finds and little updates, occasionally.</p><div class="footer-input"><input type="email" placeholder="Your email address"><button aria-label="Subscribe"><i class="bi bi-arrow-right"></i></button></div></div>
 </div><div class="footer-bottom"><span>© 2026 ShopSphere. Made for curious shoppers.</span><span>Thoughtfully selected. Lovingly delivered.</span></div></div></footer>`
})
export class FooterComponent {}