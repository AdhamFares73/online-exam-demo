import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { InputComponent } from '../../../../shared/components/Input/Input.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { catchError, exhaustMap, map, of, startWith, Subject, tap } from 'rxjs';
import { LoginRequest, LoginState } from '../../model/auth.model';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [
    RouterLink,
    ButtonComponent,
    InputComponent,
    ReactiveFormsModule,
    RippleModule,
    ToastModule,
  ],
  providers: [MessageService],
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  private readonly authService = inject(AuthService);

  private readonly messageService = inject(MessageService);

  private readonly route = inject(Router);

  private readonly submit$ = new Subject<LoginRequest>();

  readonly loginForm = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(2)]],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/(?=.*[A-Z])/),
        Validators.pattern(/(?=.*[!@#$%^&*(),.?":{}|<>])/),
      ],
    ],
  });
  private readonly loginState$ = this.submit$.pipe(
    exhaustMap((login) =>
      this.authService.login(login).pipe(
        map((response): LoginState => ({
          status: 'success',
          data: response,
        })),
        tap((state) => {
          if (state.status === 'success') {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: ' You Have Successfully Logged In.',
            });
            console.log(state.data);

            this.authService.saveDataStoreInLocalStorage(
              state.data.payload.token,
              JSON.stringify(state.data.payload.user),
            );

            setTimeout(() => {
              this.route.navigate(['/dashboard']);
            }, 3000);
          }
        }),
        catchError((error: HttpErrorResponse) => {
          const errorMessage =
            error.error?.message ?? 'Something went wrong. Please try again.';

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: errorMessage,
          });

          return of<LoginState>({
            status: 'error',
            message: errorMessage,
          });
        }),
        startWith<LoginState>({
          status: 'loading',
        }),
      ),
    ),

    startWith<LoginState>({
      status: 'idle',
    }),
  );
  getErrorMessage(field: string): string {
    const control = this.loginForm.get(field);

    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Field is required';
    }
    if (control.hasError('minlength')) {
      return `Password must be at least ${control.getError('minlength').requiredLength} characters.`;
    }

    if (control.hasError('pattern') && field === 'password') {
      return 'Password must include at least one uppercase letter and one special character.';
    }
    return '';
  }

  submit(): void {
    const registrationData: LoginRequest = {
      ...this.loginForm.getRawValue(),
    };

    this.loginForm.markAsTouched();

    if (this.loginForm.invalid || this.state().status === 'loading') {
      return;
    }

    if (!registrationData) return;

    this.submit$.next(registrationData);
  }

  readonly state = toSignal(this.loginState$, {
    initialValue: {
      status: 'idle',
    } as LoginState,
  });
}
