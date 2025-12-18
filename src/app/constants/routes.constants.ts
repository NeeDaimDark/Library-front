
export const APP_ROUTES = {
  ROOT: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  HOME: '/home',
  BOOKS: '/books',
  BOOK_DETAIL: (id: string) => `/books/${id}`,
  SETTINGS: '/settings',
  NOT_FOUND: '/404',
  WILDCARD: '**'
};


export const ROUTE_TITLES = {
  LOGIN: 'Login',
  REGISTER: 'Register',
  HOME: 'Home',
  BOOKS: 'Books',
  SETTINGS: 'Settings'
};
