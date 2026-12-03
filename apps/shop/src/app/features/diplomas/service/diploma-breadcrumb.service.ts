import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DiplomaBreadcrumbService {
  readonly diplomaTitle = signal('');

  setDiplomaTitle(title: string): void {
    this.diplomaTitle.set(title);
  }

  clearDiplomaTitle(): void {
    this.diplomaTitle.set('');
  }
}
