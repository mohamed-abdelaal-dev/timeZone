export const baseUrlGlobal: string = '';

export const baseUrl: string = baseUrlGlobal;

export enum Authorization {
  postRegister = 'Authorization/Register',
  postLogin = 'Authorization/Login',
  postForgetPassowrd = 'Authorization/ForgetPassowrd',
  postRestPassowrd = 'Authorization/RestPassowrd',
  postChangePassword = 'Authorization/ChangePassword',
  postVerfication = 'Authorization/Verfication',
  postResetCode = 'Authorization/ResetCode',
}

export enum Home {
  GetOffers = 'Home/offers',
  GetCategories = 'Home/catgories',
  GetTrending = 'Home/trending',
}

export enum Favorite {
  getFavorite = 'user/Favorite?page=',
  postFavorite = 'user/Favorite',
  deleteFavorite = 'user/Favorite',
}

export enum Categories {
  getCategories = 'categories',
  getCategory = 'categories/?categoryId=',
}

export enum Product {
  getDetails = 'Product/details',
  getReviews = 'Product/reviews?productId=1&page=1', //Product/reviews?productId={1}&page={1}
  postRate = 'Product/rate',
  getOffers = 'Product/offers?page=', //Product/offers?page={1}
}

export enum Cart {
  getCart = 'Cart',
  putCart = 'Cart',
  deleteCart = 'Cart',
}

export enum Coupons {
  GetCoupons = 'user/Coupons',
}

export enum Order {
  postOrder = 'Order',
  getOrder = 'Order',
  getCurrentOrders = 'Order/currentOrders?page=',
  getOldOrders = 'Order/oldOrders?page=',
  postOrderDetails = 'Order/?orderId=',
}

export enum Search {
  postSearch = 'Search?page=',
}

export enum Profile {
  getUser = 'user/Profile',
  putUser = 'user/Profile',
}

export enum Notification {
  getNotification = 'user/Notification?page=1',
}
