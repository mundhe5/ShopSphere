import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ShopService } from '../../core/services/shop.service';
@Component({
 selector:'app-orders',standalone:true,imports:[RouterLink,DatePipe],
 template:`<section class="container section-pad"><div class="eyebrow">YOUR SHOPSPHERE STORY</div><h1>Order <em>history.</em></h1><p class="section-subtitle">All your recent good finds, in one place.</p>@if(shop.orders().length){<div class="orders-list">@for(order of shop.orders();track order.id){<article class="order-card"><div class="order-card-head"><div><small>ORDER REFERENCE</small><b>{{order.id}}</b></div><span class="status-pill">{{order.status}}</span></div><div class="order-card-body">@for(line of order.items;track line.product.id){<div class="order-mini-item"><img [src]="line.product.image" [alt]="line.product.name"><span>{{line.product.name}} × {{line.quantity}}</span></div>}</div><div class="order-card-foot"><span>{{order.date | date:'mediumDate'}}</span><strong>₹{{order.total.toLocaleString('en-IN')}}</strong></div></article>}</div>}@else{<div class="empty-state"><i class="bi bi-box-seam"></i><h3>Your next good find is out there.</h3><p>Your orders will appear here after checkout.</p><a routerLink="/shop" class="btn-primary-custom">Explore the shop</a></div>}</section>`
})
export class OrdersComponent {shop=inject(ShopService);}