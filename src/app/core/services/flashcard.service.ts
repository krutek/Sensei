import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Flashcard } from '../models/flashcards/flashcard';
import { Observable } from 'rxjs';
import { Environment } from '../../../environments/environments.development';
import { FlashcardType } from '../models/flashcards/flashcardType';
import { TranslationService } from '../services/translate.service';

@Injectable({
  providedIn: 'root',
})
export class FlashcardService {
  private readonly http = inject(HttpClient);
  private readonly translationService = inject(TranslationService);

  getSingleFlashcard(): Observable<Flashcard> {
    const language = this.translationService.getCurrentLanguage();
    console.log('Current language:', language); // Log the current language
    return this.http.get<Flashcard>(`${Environment.apiUrl}/flashcards/random`, {
      params: { language: language },
    });
  }
  getSingleFlashcardByType(flashcardTypeId: number): Observable<Flashcard> {
    return this.http.get<Flashcard>(`${Environment.apiUrl}/flashcards/type`, {
      params: { flashcardTypeId: flashcardTypeId },
    });
  }
  getFlashcardTypes(): Observable<FlashcardType[]> {
    return this.http.get<FlashcardType[]>(`${Environment.apiUrl}/flashcards/types`);
  }
}
