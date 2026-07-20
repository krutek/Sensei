import { Component, Input } from '@angular/core';
import { Vocabulary } from '../../models/vocabulary';


@Component({
  selector: 'app-vocabulary-table',
  standalone: true,
  imports: [],
  templateUrl: './vocabulary-table-component.html',
  styleUrl: './vocabulary-table-component.css',
})
export class VocabularyTableComponent {

  @Input()
  words: Vocabulary[] = [];
}
