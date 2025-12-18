import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { HomeComponent } from './pages/home/home.component';
import { BooksListComponent } from './components/books-list/books-list.component';
import { BookFormComponent } from './components/book-form/book-form.component';
import { BookDetailComponent } from './components/book-detail/book-detail.component';
import { authGuard } from './guards/auth.guard';
import { APP_ROUTES } from './constants/routes.constants';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: APP_ROUTES.LOGIN, 
    pathMatch: 'full' 
  },
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    path: 'register', 
    component: RegisterComponent 
  },
  { 
    path: 'home', 
    component: HomeComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'books', 
    component: BooksListComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'books/create', 
    component: BookFormComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'books/:id', 
    component: BookDetailComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'books/:id/edit', 
    component: BookFormComponent,
    canActivate: [authGuard]
  },
  { 
    path: APP_ROUTES.WILDCARD, 
    redirectTo: APP_ROUTES.LOGIN 
  }
];
