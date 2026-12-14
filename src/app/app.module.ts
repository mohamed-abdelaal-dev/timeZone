import { SwiperComponent } from './shared/swiper.component';
import { FilterPipe } from './shared/filter.pipe';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { ErrorComponent } from './shared/components/error/error.component';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { ProductsComponent } from './components/products/products.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';

// primeng material
// import {AccordionModule} from 'primeng/accordion';     //accordion and accordion tab
// import {MenuItem} from 'primeng/api';

// translate
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

// Angular Material
// Material Form Controls
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// Material Navigation
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
// Material Layout
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatListModule } from '@angular/material/list';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTreeModule } from '@angular/material/tree';
// Material Buttons & Indicators
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRippleModule } from '@angular/material/core';
// Material Popups & Modals
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
// Material Data tables
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';

// Carousel Home

// Carousel Home

// star rating
import { NgxStarRatingModule } from 'ngx-star-rating';

// star rating
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

//  Gallery prod-details
import { NgxGalleryModule } from '@kolkov/ngx-gallery';

// Toastr
import { ToastrModule } from 'ngx-toastr';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { ForgotPassComponent } from './components/auth/forgot-pass/forgot-pass.component';
import { FavoriteComponent } from './components/favorite/favorite.component';
import { SearchComponent } from './components/search/search.component';
import { ProfileComponent } from './components/profile/profile.component';
import { OrdersComponent } from './components/orders/orders.component';
import { ChangePassComponent } from './components/auth/change-pass/change-pass.component';
import { ConfirmPassComponent } from './components/auth/confirm-pass/confirm-pass.component';
import { ShopComponent } from './components/shop/shop.component';
import { ProdDetailsComponent } from './components/prod-details/prod-details.component';
import { OrderDetailsComponent } from './components/orders/order-details/order-details.component';

import { CookieService } from 'ngx-cookie-service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { VerificationComponent } from './components/auth/verification/verification.component';
import { ProductComponent } from './shared/components/product/product.component';
import { BigTitleComponent } from './shared/components/big-title/big-title.component';
import { CategoryComponent } from './shared/components/category/category.component';
import { RatingComponent } from './shared/components/rating/rating.component';
import { ReviewsComponent } from './components/reviews/reviews.component';
import { ReviewComponent } from './shared/components/review/review.component';

// search

import { SettingsComponent } from './components/settings/settings.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ThemesComponent } from './shared/components/themes/themes.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { SummaryPipe } from './shared/pipes/summary.pipe';


@NgModule({
  declarations: [
    SwiperComponent,
    FilterPipe,
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    ErrorComponent,
    ShoppingCartComponent,
    CategoriesComponent,
    ProductsComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPassComponent,
    FavoriteComponent,
    SearchComponent,
    ProfileComponent,
    OrdersComponent,
    ChangePassComponent,
    ConfirmPassComponent,
    ShopComponent,
    ProdDetailsComponent,
    OrderDetailsComponent,
    VerificationComponent,
    ProductComponent,
    BigTitleComponent,
    CategoryComponent,
    RatingComponent,
    ReviewsComponent,
    ReviewComponent,
    SettingsComponent,
    ContactUsComponent,
    TermsConditionsComponent,
    AboutUsComponent,
    ThemesComponent,
    CheckoutComponent,
    SummaryPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,

    NgxGalleryModule,    NgxStarRatingModule,
    NgbModule,

    ToastrModule.forRoot(),
    SweetAlert2Module.forRoot(),    MatAutocompleteModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatMenuModule,
    MatSidenavModule,
    MatToolbarModule,
    MatCardModule,
    MatDividerModule,
    MatExpansionModule,
    MatGridListModule,
    MatListModule,
    MatStepperModule,
    MatTabsModule,
    MatTreeModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatBadgeModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatRippleModule,
    MatBottomSheetModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,

    TranslateModule.forRoot({
      defaultLanguage:'en',
      loader:{
        provide:TranslateLoader,
        useFactory:createTranslateLoader,
        deps: [HttpClient]
      }
    }),
     BrowserAnimationsModule,
  ],
  providers: [CookieService],
  bootstrap: [AppComponent]
})
export class AppModule { }


export function createTranslateLoader(http:HttpClient){
  return new TranslateHttpLoader(http, './assets/i18n/','.json')
}
