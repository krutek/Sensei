import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Flashcard } from '../models/flashcard';
import { Observable } from 'rxjs';
import { Environment } from '../../../environments/environments.development';

@Injectable({
  providedIn: 'root'
})


export class FlashcardService {

    private readonly http = inject(HttpClient); 

    getSingleFlashcard(): Observable<Flashcard> {
       return this.http.get<Flashcard>(`${Environment.apiUrl}/flashcards/random`);
                                        
    }
}