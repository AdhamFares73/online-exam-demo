import { Component, inject } from '@angular/core';
import { InputComponent } from '../../../../shared/components/Input/Input.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { environment } from '../../../../../environments/environment';
import { catchError, exhaustMap, map, of, startWith, Subject, tap } from 'rxjs';
import {
  forgetPasswordRequest,
  ForgetPasswordState,
} from '../../model/auth.model';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css'],
  imports: [
    InputComponent,
    ButtonComponent,
    RouterLink,
    ReactiveFormsModule,
    RippleModule,
    ToastModule,
  ],
  providers: [MessageService],
})
export class ForgetPasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);
  private readonly redirect = environment.frontendUrl;
  private readonly submit$ = new Subject<forgetPasswordRequest>();

  emailForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    redirectUrl: [`${this.redirect}/auth/reset-password`],
  });

  get emailControl() {
    return this.emailForm.controls.email;
  }
  private readonly forgetPasswordState$ = this.submit$.pipe(
    exhaustMap((forgetPassword) =>
      this.authService.confirmForgetPassword(forgetPassword).pipe(
        map((response): ForgetPasswordState => ({
          status: 'success',
          data: response,
        })),
        tap((state) => {
          if (state.status === 'success') {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'A Reset Link Has Been Sent To Your Email',
            });
          }
          setTimeout(() => {
            this.router.navigate(['/auth/verify-reset-code'], {
              state: {
                email: this.emailControl.value,
              },
            });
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

          return of<ForgetPasswordState>({
            status: 'error',
            message: errorMessage,
          });
        }),
        startWith<ForgetPasswordState>({
          status: 'loading',
        }),
      ),
    ),

    startWith<ForgetPasswordState>({
      status: 'idle',
    }),
  );
  readonly state = toSignal(this.forgetPasswordState$, {
    initialValue: {
      status: 'idle',
    } as ForgetPasswordState,
  });
  submit(): void {
    const formValue: forgetPasswordRequest = {
      ...this.emailForm.getRawValue(),
    };
    this.emailForm.markAllAsTouched();
    if (this.emailForm.invalid || this.state().status === 'loading') {
      return;
    }
    this.submit$.next(formValue);
  }

  getErrorMessage(field: string): string {
    const control = this.emailForm.get(field);
    if (!control || !control.errors || !control.touched) {
      return '';
    }
    if (control.hasError('required')) {
      return 'Email is required';
    }
    if (control.hasError('email')) {
      return 'Enter a valid email address.';
    }

    return '';
  }
}
