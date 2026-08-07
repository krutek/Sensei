import { Component, OnInit } from '@angular/core';
import { Flashcard } from '../../models/flashcard';
@Component({
  selector: 'app-flashcard-component',
  imports: [],
  templateUrl: './flashcard-component.html',
  styleUrl: './flashcard-component.css',
})
export class FlashcardComponent implements OnInit {

  flashcards : Flashcard[] = [ { id: 1, japaneseWord: 'こんにちは', englishWord: 'Hello', polishWord: 'Cześć' },
  { id: 2, japaneseWord: 'ありがとう', englishWord: 'Thank you', polishWord: 'Dziękuję' },
  { id: 3, japaneseWord: 'さようなら', englishWord: 'Goodbye', polishWord: 'Do widzenia' },
  { id: 4, japaneseWord: 'おはよう', englishWord: 'Good morning', polishWord: 'Dzień dobry' },
  { id: 5, japaneseWord: 'こんばんは', englishWord: 'Good evening', polishWord: 'Dobry wieczór' },
  { id: 6, japaneseWord: 'すみません', englishWord: 'Excuse me', polishWord: 'Przepraszam' },
  { id: 7, japaneseWord: 'はい', englishWord: 'Yes', polishWord: 'Tak' },
  { id: 8, japaneseWord: 'いいえ', englishWord: 'No', polishWord: 'Nie' },
  { id: 9, japaneseWord: 'わかりました', englishWord: 'I understand', polishWord: 'Rozumiem' },
  { id: 10, japaneseWord: 'わかりません', englishWord: 'I don\'t understand', polishWord: 'Nie rozumiem' }];


  randomFlashcard: Flashcard | null = null;

  ngOnInit(): void {
    this.randomFlashCard();
  }
  randomFlashCard()
  {
    const randomIndex = Math.floor(Math.random() * this.flashcards.length);
    this.randomFlashcard = this.flashcards[randomIndex];
  }

}
