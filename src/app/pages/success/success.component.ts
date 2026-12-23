import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
@Component({
 selector:'app-success',standalone:true,imports:[RouterLink],
 template:`<section class="success-page container"><div class="success-icon"><i class="bi bi-check2"></i></div><div class="eyebrow">THAT'S A GOOD CHOICE</div><h1>Your order is<br><em>in the works.</em></h1><p>Thank you for choosing ShopSphere. Your demo order has been placed successfully.</p><div class="order-id">ORDER REFERENCE <strong>{{id}}</strong></div><div class="success-actions"><a routerLink="/orders" class="btn-primary-custom">View my orders <i class="bi bi-arrow-right"></i></a><a routerLink="/shop" class="text-link">Keep exploring</a></div><small>Portfolio demo only — no real payment or shipment is created.</small></section>`
})
export class SuccessComponent {id=inject(ActivatedRoute).snapshot.paramMap.get('id');}