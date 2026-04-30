export enum Directions {
  RTL = "rtl",
  LTR = "ltr",
}

export enum Languages {
  ENGLISH = "en",
  ARABIC = "ar",
}

export enum Routes {
  // Pages
  ROOT = "/",
  SHOP = "/shop",
  ABOUT = "/about",
  CONTACT = "/contact",
  WISHLIST = "/wishlist",
  CART = "/cart",
  CHECKOUT = "/checkout",

  // Auth
  LOGIN = "/auth/login",
  REGISTER = "/auth/register",
  FORGOT_PASSWORD = "/auth/forgot-password",
  RESET_PASSWORD = "/auth/reset-password",
  VERIFY = "/auth/verify",

  // Profile
  PROFILE = "/profile",
  PROFILE_ORDERS = "/profile/orders",
  PROFILE_REVIEWS = "/profile/reviews",
  PROFILE_SETTINGS = "/profile/settings",

  // Admin
  ADMIN = "/admin",
  ADMIN_PRODUCTS = "/admin/products",
  ADMIN_PRODUCTS_ADD = "/admin/products/add",
  ADMIN_PRODUCTS_UPDATE = "/admin/products/update",
  ADMIN_CATEGORIES = "/admin/categories",
  ADMIN_CATEGORIES_ADD = "/admin/categories/add",
  ADMIN_CATEGORIES_UPDATE = "/admin/categories/update",
  ADMIN_ORDERS = "/admin/orders",
  ADMIN_MESSAGES = "/admin/messages",
  ADMIN_REVIEWS = "/admin/reviews",
  ADMIN_USERS = "/admin/users",
  ADMIN_USER_PROFILE = "/admin/user-profile",
  ADMIN_SETTINGS = "/admin/settings",
}

export enum Pages {
  HOME = "Home",
  PRODUCTS = "Products",
  ABOUT = "About",
  CONTACT = "Contact",
  CART = "Cart",
  PROFILE = "Profile",
  LOGIN = "signin",
  Register = "signup",
  FORGOT_PASSWORD = "forgot-password",
  CATEGORIES = "Categories",
  FAVORITES = "Favorites",
  USERS = "Users",
  ORDERS = "Orders",
  NEW = "new",
  EDIT = "edit",
}

export enum Navigate {
  NEXT = "next",
  PREV = "prev",
}
export enum Responses {
  SUCCESS = "success",
  ERROR = "error",
  WARNING = "warning",
  INFO = "info",
}

export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}

export enum SortBy {
  CREATED_AT = "createdAt",
  UPDATED_AT = "updatedAt",
  NAME = "name",
  EMAIL = "email",
  PHONE = "phone",
  STATUS = "status",
  START_DATE = "startDate",
  END_DATE = "endDate",
}

export enum Environments {
  PROD = "production",
  DEV = "development",
}
export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}
