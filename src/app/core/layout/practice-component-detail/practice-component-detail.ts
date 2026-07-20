import { Component, inject, Input, input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { VocabularyTableComponent } from '../vocabulary-table-component/vocabulary-table-component';
import { QuestionComponent } from '../vocabulary-question-component/vocabulary-question-component';
import { Practice } from '../../models/practice';
import { PracticeService } from '../../services/practice.service';
import { Vocabulary } from '../../models/vocabulary';

@Component({
  selector: 'app-practice-component-detail',
  standalone: true,
  imports: [
    VocabularyTableComponent,
    QuestionComponent
  ],
  templateUrl: './practice-component-detail.html',
  styleUrl: './practice-component-detail.css',
})
export class PracticeComponentDetail implements OnInit {
  @Input() words: Vocabulary[] = [];

   private practiceService = inject(PracticeService);
    practice?: Practice;
    id?: Number; 

    constructor(
    private route: ActivatedRoute
  ) {

    //this.practice = this.practiceService.getPractice(this.id);
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.practiceService.getLesson(this.id).subscribe((data: Practice | undefined) => {this.practice = data});
    }
}
