import { HttpErrorResponse } from '@angular/common/http';

export function getErrorMessage(err: HttpErrorResponse): string {
  if (typeof err.error === 'string' && err.error && err.status < 500) {
    return err.error;
  }

  if (err.error?.errors) {
    return (Object.values(err.error.errors) as string[][]).flat().join(' ');
  }

  if (err.status === 404) return 'Kayıt bulunamadı.';
  if (err.status === 403) return 'Bu işlem için yetkiniz yok.';
  return 'İşlem yapılamadı, lütfen tekrar deneyin.';
}
