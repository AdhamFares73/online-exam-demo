import { Route } from '@angular/router';
import { resetPasswordGuard } from './core/guard/reset-password-guard';
import { guestGuard } from './core/guard/guest-guard';
import { authGuard } from './core/guard/auth-guard';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./core/layout/auth-layout/auth-layout.component').then(
        (m) => m.AuthLayoutComponent,
      ),
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./features/authentication/pages/login/login.component').then(
            (m) => m.LoginComponent,
          ),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/authentication/pages/register/register.component').then(
            (m) => m.RegisterComponent,
          ),
      },
      {
        path: 'forget-password',
        loadComponent: () =>
          import('./features/authentication/pages/forget-password/forget-password.component').then(
            (m) => m.ForgetPasswordComponent,
          ),
      },
      {
        path: 'verify-reset-code',
        loadComponent: () =>
          import('./features/authentication/pages/forget-password-verify-otp/forget-password-verify-otp.component').then(
            (m) => m.ForgetPasswordVerifyOtpComponent,
          ),
      },
      {
        path: 'reset-password',
        canActivate: [resetPasswordGuard],
        loadComponent: () =>
          import('./features/authentication/pages/reset-password/reset-password.component').then(
            (m) => m.ResetPasswordComponent,
          ),
      },
    ],
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./core/layout/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent,
      ),
    children: [
      {
        path: '',
        redirectTo: 'diploma',
        pathMatch: 'full',
      },
      {
        path: 'diploma',
        loadComponent: () =>
          import('./features/diplomas/diplomas.component').then(
            (m) => m.DiplomasComponent,
          ),
      },
      // {
      //   path: 'users',
      //   loadComponent: () =>
      //     import('./features/dashboard/users/users.component').then((m) => m.UsersComponent),
      // },
      // {
      //   path: 'products',
      //   loadComponent: () =>
      //     import('./features/dashboard/products/products.component').then(
      //       (m) => m.ProductsComponent,
      //     ),
      // },
      // {
      //   path: 'settings',
      //   children: [
      //     {
      //       path: 'update-user',
      //       loadComponent: () =>
      //         import('./features/dashboard/settings/update-user/update-user.component').then(
      //           (m) => m.UpdateUserComponent,
      //         ),
      //     },
      //   ],
      // },
    ],
  },
];
