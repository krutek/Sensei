import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private translate = inject(TranslateService);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    this.translate.addLangs(['pl', 'en']);
    this.translate.setFallbackLang('pl');

    if (isPlatformBrowser(this.platformId)) {
      const savedLanguage = localStorage.getItem('lang') || 'pl';

      this.translate.use(savedLanguage);
    } else {
      this.translate.use('pl');
    }
  }

  changeLanguage(language: string): void {
    this.translate.use(language);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', language);
    }
  }

  getCurrentLanguage(): string {
    return this.translate.currentLang() || 'pl';
  }
}
