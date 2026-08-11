import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Flashcard } from '../models/flashcards/flashcard';
import { Observable } from 'rxjs';
import { Environment } from '../../../environments/environments.development';
import { FlashcardType } from '../models/flashcards/flashcardType';

@Injectable({
  providedIn: 'root',
})
export class FlashcardService {
  private readonly http = inject(HttpClient);

  getSingleFlashcard(): Observable<Flashcard> {
    return this.http.get<Flashcard>(`${Environment.apiUrl}/flashcards/random`);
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
