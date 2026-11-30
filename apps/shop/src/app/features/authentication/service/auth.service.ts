import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import {
  ConfirmOtpRequest,
  ConfirmOtpResponse,
  forgetPasswordRequest,
  forgetPasswordResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  resetPasswordRequest,
  resetPasswordResponse,
  SendEmailVerificationRequest,
  SendEmailVerificationResponse,
} from '../model/auth.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly baseUrl = environment.apiUrl;
  private readonly authUrl = `${this.baseUrl}/api/auth`;

  private readonly httpClient = inject(HttpClient);

  // Login
  login(params: LoginRequest): Observable<LoginResponse> {
    return this.httpClient.post<LoginResponse>(`${this.authUrl}/login`, params);
  }

  // Save Authentication Data
  saveDataStoreInLocalStorage(token: string, userData: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('userData', userData);
  }

  // Clear Authentication Data
  clearLocalStorage(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
  }

  // Start Registration Cycle

  emailVerification(
    params: SendEmailVerificationRequest,
  ): Observable<SendEmailVerificationResponse> {
    return this.httpClient.post<SendEmailVerificationResponse>(
      `${this.authUrl}/send-email-verification`,
      params,
    );
  }

  confirmOtpVerification(
    params: ConfirmOtpRequest,
  ): Observable<ConfirmOtpResponse> {
    return this.httpClient.post<ConfirmOtpResponse>(
      `${this.authUrl}/confirm-email-verification`,
      params,
    );
  }

  confirmRegistration(params: RegisterRequest): Observable<RegisterResponse> {
    return this.httpClient.post<RegisterResponse>(
      `${this.authUrl}/register`,
      params,
    );
  }

  confirmForgetPassword(
    params: forgetPasswordRequest,
  ): Observable<forgetPasswordResponse> {
    return this.httpClient.post<forgetPasswordResponse>(
      `${this.authUrl}/forgot-password`,
      params,
    );
  }

  confirmResetPassword(
    params: resetPasswordRequest,
  ): Observable<resetPasswordResponse> {
    return this.httpClient.post<resetPasswordResponse>(
      `${this.authUrl}/reset-password`,
      params,
    );
  }
}
