import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
@Component({
 selector:'app-login',standalone:true,imports:[FormsModule,RouterLink],
 template:`<section class="auth-page"><div class="auth-visual"><div class="auth-visual-copy"><span>THE GOOD LIFE, CURATED.</span><h2>Make room for<br><em>more wonder.</em></h2><p>Your next favourite thing is closer than you think.</p></div></div><div class="auth-form-wrap"><div class="auth-form"><div class="eyebrow">WELCOME TO SHOPSPHERE</div><h1>Good to see<br>you <em>again.</em></h1><p>Sign in to pick up where you left off.</p><form (ngSubmit)="login()"><label>Email address</label><input class="form-control" type="email" [(ngModel)]="email" name="email" required email placeholder="you@example.com"><label>Password</label><input class="form-control" type="password" [(ngModel)]="password" name="password" required minlength="6" placeholder="At least 6 characters"><button class="btn-primary-custom w-100" type="submit">Sign in <i class="bi bi-arrow-right"></i></button></form>@if(message){<div class="alert alert-success mt-3">{{message}}</div>}<div class="auth-switch">New around here? <a routerLink="/shop">Start exploring</a></div><small class="demo-note">Demo sign-in: any valid email and password (6+ characters).</small></div></div></section>`
})
export class LoginComponent {
 email='';password='';message='';
 constructor(private router:Router){}
 login(){if(this.email.includes('@')&&this.password.length>=6){localStorage.setItem('shopsphere-user',JSON.stringify({email:this.email}));this.message='Welcome back!';setTimeout(()=>this.router.navigate(['/']),500);}else{this.message='Please enter a valid email and a password of at least 6 characters.';}}
}