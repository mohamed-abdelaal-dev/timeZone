import { ReviewsComponent } from './components/reviews/reviews.component';
import { VerificationComponent } from './components/auth/verification/verification.component';
import { ErrorComponent } from './shared/components/error/error.component';
import { OrderDetailsComponent } from './components/orders/order-details/order-details.component';
import { ProdDetailsComponent } from './components/prod-details/prod-details.component';
import { ShopComponent } from './components/shop/shop.component';
import { ConfirmPassComponent } from './components/auth/confirm-pass/confirm-pass.component';
import { ChangePassComponent } from './components/auth/change-pass/change-pass.component';
import { OrdersComponent } from './components/orders/orders.component';
import { ProfileComponent } from './components/profile/profile.component';
import { SearchComponent } from './components/search/search.component';
import { FavoriteComponent } from './components/favorite/favorite.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { ProductsComponent } from './components/products/products.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';
import { HomeComponent } from './components/home/home.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ForgotPassComponent } from './components/auth/forgot-pass/forgot-pass.component';
import { AuthGuard } from './components/auth/auth.guard';
import { SettingsComponent } from './components/settings/settings.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { CheckoutComponent } from './components/checkout/checkout.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'orders', canActivate: [AuthGuard], component: OrdersComponent },
  { path: 'reviews', canActivate: [AuthGuard], component: ReviewsComponent },
  { path: 'order-details', canActivate: [AuthGuard], component: OrderDetailsComponent },
  { path: 'profile', canActivate: [AuthGuard], component: ProfileComponent },
  { path: 'settings', canActivate: [AuthGuard], component: SettingsComponent },
  { path: 'search', component: SearchComponent },
  { path: 'favorite', canActivate: [AuthGuard], component: FavoriteComponent },
  // { path: 'shop', component: ShopComponent },
  { path: 'shopping', canActivate: [AuthGuard], component: ShoppingCartComponent },
  { path: 'checkout', canActivate: [AuthGuard], component: CheckoutComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'product-details', component: ProdDetailsComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'termsAndConditions', component: TermsConditionsComponent },
  // Auth
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'verification', component: VerificationComponent },
  { path: 'forgot-pass', component: ForgotPassComponent },
  { path: 'change-pass', component: ChangePassComponent },
  { path: 'confirm-pass', component: ConfirmPassComponent },

  { path: 'error', component: ErrorComponent },
  { path: '**', redirectTo: '/', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
