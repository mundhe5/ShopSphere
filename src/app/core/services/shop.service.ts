import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { PRODUCTS } from '../data/products';

export interface CartLine { product: Product; quantity: number; }

@Injectable({ providedIn: 'root' })
export class ShopService {
  products = signal<Product[]>(PRODUCTS);
  cart = signal<CartLine[]>(this.read<CartLine[]>('shopsphere-cart', []));
  wishlist = signal<number[]>(this.read<number[]>('shopsphere-wishlist', []));
  orders = signal<any[]>(this.read<any[]>('shopsphere-orders', []));
  cartCount = computed(() => this.cart().reduce((sum, line) => sum + line.quantity, 0));
  cartTotal = computed(() => this.cart().reduce((sum, line) => sum + line.product.price * line.quantity, 0));

  private read<T>(key: string, fallback: T): T {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; }
    catch { return fallback; }
  }
  private save<T>(key: string, value: T): void { localStorage.setItem(key, JSON.stringify(value)); }

  addToCart(product: Product): void {
    if (product.stock < 1) return;
    const current = [...this.cart()];
    const found = current.find(line => line.product.id === product.id);
    if (found) found.quantity = Math.min(found.quantity + 1, product.stock);
    else current.push({ product, quantity: 1 });
    this.cart.set(current); this.save('shopsphere-cart', current);
  }
  updateQuantity(id: number, quantity: number): void {
    const next = this.cart().map(line => line.product.id === id ? {...line, quantity: Math.max(1, Math.min(quantity, line.product.stock))} : line);
    this.cart.set(next); this.save('shopsphere-cart', next);
  }
  removeFromCart(id: number): void {
    const next = this.cart().filter(line => line.product.id !== id);
    this.cart.set(next); this.save('shopsphere-cart', next);
  }
  clearCart(): void { this.cart.set([]); this.save('shopsphere-cart', []); }
  toggleWishlist(product: Product): void {
    const current = this.wishlist();
    const next = current.includes(product.id) ? current.filter(id => id !== product.id) : [...current, product.id];
    this.wishlist.set(next); this.save('shopsphere-wishlist', next);
  }
  isWishlisted(id: number): boolean { return this.wishlist().includes(id); }
  placeOrder(details: any): string {
    const id = 'SS-' + Date.now().toString().slice(-8);
    const order = { id, date: new Date().toISOString(), items: this.cart(), total: this.cartTotal(), status: 'Confirmed', details };
    const next = [order, ...this.orders()]; this.orders.set(next); this.save('shopsphere-orders', next);
    this.clearCart(); return id;
  }
  addProduct(product: Product): void { this.products.set([product, ...this.products()]); }
  deleteProduct(id: number): void { this.products.set(this.products().filter(p => p.id !== id)); }
}