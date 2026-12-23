import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { WishlistComponent } from './pages/wishlist/wishlist.component';
import { LoginComponent } from './pages/login/login.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { SuccessComponent } from './pages/success/success.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { AdminComponent } from './pages/admin/admin.component';

export const routes: Routes = [
  {path:'', component:HomeComponent, title:'ShopSphere — Discover better'},
  {path:'shop', component:ShopComponent, title:'Shop — ShopSphere'},
  {path:'product/:id', component:ProductDetailComponent, title:'Product — ShopSphere'},
  {path:'cart', component:CartComponent, title:'Your Cart — ShopSphere'},
  {path:'wishlist', component:WishlistComponent, title:'Wishlist — ShopSphere'},
  {path:'login', component:LoginComponent, title:'Welcome — ShopSphere'},
  {path:'checkout', component:CheckoutComponent, title:'Checkout — ShopSphere'},
  {path:'success/:id', component:SuccessComponent, title:'Order Confirmed — ShopSphere'},
  {path:'orders', component:OrdersComponent, title:'My Orders — ShopSphere'},
  {path:'admin', component:AdminComponent, title:'Admin — ShopSphere'},
  {path:'**', redirectTo:''}
];