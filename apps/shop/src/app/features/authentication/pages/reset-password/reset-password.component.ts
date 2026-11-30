import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../model/password-match.validator';
import { InputComponent } from '../../../../shared/components/Input/Input.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, exhaustMap, map, of, startWith, Subject, tap } from 'rxjs';
import { AuthService } from '../../service/auth.service';
import {
  resetPasswordRequest,
  ResetPasswordState,
} from '../../model/auth.model';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css'],
  imports: [
    InputComponent,
    ReactiveFormsModule,
    ButtonComponent,
    RouterLink,
    RippleModule,
    ToastModule,
  ],
  providers: [MessageService],
})
export class ResetPasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);
  private readonly submit$ = new Subject<resetPasswordRequest>();
  private readonly tokenParam = toSignal(
    this.activatedRoute.queryParamMap.pipe(
      map((params) => params.get('token')),
    ),
    { initialValue: null },
  );
  readonly token = computed(() => {
    const token = this.tokenParam()?.trim() ?? '';

    return token.length > 0 ? token : '';
  });
  readonly passwordForm = this.fb.nonNullable.group(
    {
      newPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/(?=.*[A-Z])/),
          Validators.pattern(/(?=.*[!@#$%^&*(),.?":{}|<>])/),
        ],
      ],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordMatchValidator('newPassword', 'confirmPassword') },
  );
  private readonly resetPasswordState$ = this.submit$.pipe(
    exhaustMap((resetPassword) =>
      this.authService.confirmResetPassword(resetPassword).pipe(
        map((response): ResetPasswordState => ({
          status: 'success',
          data: response,
        })),
        tap((state) => {
          if (state.status === 'success') {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail:
                'Password Has Been Change Succeesfully , You can sign in with your new password.',
            });
          }
          setTimeout(() => {
            this.router.navigate(['/auth']);
          }, 3000);
        }),
        catchError((error: HttpErrorResponse) => {
          const errorMessage =
            error.error?.message ?? 'Something went wrong. Please try again.';

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: errorMessage,
          });

          return of<ResetPasswordState>({
            status: 'error',
            message: errorMessage,
          });
        }),
        startWith<ResetPasswordState>({
          status: 'loading',
        }),
      ),
    ),

    startWith<ResetPasswordState>({
      status: 'idle',
    }),
  );
  readonly state = toSignal(this.resetPasswordState$, {
    initialValue: {
      status: 'idle',
    } as ResetPasswordState,
  });
  submit() {
    const formValue: resetPasswordRequest = {
      token: this.token(),
      ...this.passwordForm.getRawValue(),
    };

    this.passwordForm.markAllAsTouched();
    if (this.passwordForm.invalid) {
      return;
    }

    this.submit$.next(formValue);
  }
  getErrorMessage(field: string): string {
    const control = this.passwordForm.get(field);

    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Field is required';
    }

    if (control.hasError('minlength') && field === 'password') {
      return 'Password must be at least 8 characters.';
    }

    if (control.hasError('pattern') && field === 'password') {
      return 'Password must include at least one uppercase letter and one special character.';
    }
    return '';
  }
}
