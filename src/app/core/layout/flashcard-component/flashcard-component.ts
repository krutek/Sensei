import { Component, OnInit, inject, ChangeDetectionStrategy, ChangeDetectorRef  } from '@angular/core';
import { Flashcard } from '../../models/flashcard';
import { FlashcardService } from '../../services/flashcard.service';
import { CommonModule } from '@angular/common'; // 1. Import CommonModule

@Component({
  selector: 'app-flashcard-component',
  imports: [CommonModule],
  templateUrl: './flashcard-component.html',
  styleUrl: './flashcard-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlashcardComponent implements OnInit {

  private readonly flashcardService = inject(FlashcardService); 
  public displayAnswer: boolean = false;
  flashcard: Flashcard | null = null;
  
  constructor(
  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.randomFlashcard();
  }
  
  randomFlashcard()
  {
    this.flashcardService.getSingleFlashcard().subscribe((flashcard: Flashcard) => {
         console.log('response:', flashcard);
      this.flashcard = flashcard;
      this.displayAnswer = false;
      this.cdr.markForCheck();
    });
  }

  showAnswer()
  {
    this.displayAnswer = true;
  }



}
