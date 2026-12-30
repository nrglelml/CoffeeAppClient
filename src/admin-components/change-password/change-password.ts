import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { getErrorMessage } from '../../utils/api-error';

// Identity hataları İngilizce gelir, koduna göre Türkçesini gösteriyoruz
const PASSWORD_ERRORS: Record<string, string> = {
  PasswordMismatch: 'Mevcut şifre hatalı.',
  PasswordTooShort: 'Yeni şifre en az 6 karakter olmalı.',
  PasswordRequiresUpper: 'Yeni şifrede en az bir büyük harf olmalı.',
  PasswordRequiresLower: 'Yeni şifrede en az bir küçük harf olmalı.',
  PasswordRequiresDigit: 'Yeni şifrede en az bir rakam olmalı.',
  PasswordRequiresNonAlphanumeric: 'Yeni şifrede en az bir sembol olmalı.',
};

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-change-password',
  styleUrl: './change-password.css',
  templateUrl: './change-password.html',
})
export class ChangePassword {
  private authService = inject(AuthService);
  private fb = inject(NonNullableFormBuilder);

  successMessage = signal('');
  errors = signal<string[]>([]);

  passwordForm = this.fb.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required],
  });

  changePassword(): void {
    this.successMessage.set('');
    this.errors.set([]);

    const { currentPassword, newPassword, confirmPassword } = this.passwordForm.getRawValue();

    if (newPassword !== confirmPassword) {
      this.errors.set(['Yeni şifreler birbiriyle aynı değil.']);
      return;
    }

    this.authService.changePassword({ currentPassword, newPassword }).subscribe({
      next: () => {
        this.passwordForm.reset();
        this.successMessage.set('Şifreniz değiştirildi.');
      },
      error: (err: HttpErrorResponse) => this.errors.set(this.toMessages(err)),
    });
  }

  private toMessages(err: HttpErrorResponse): string[] {
    if (Array.isArray(err.error)) {
      return err.error.map((x) => PASSWORD_ERRORS[x.code] ?? x.description);
    }
    return [getErrorMessage(err)];
  }
}
