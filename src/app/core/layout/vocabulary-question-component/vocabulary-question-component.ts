import { Component, Input } from '@angular/core';
import { Question } from '../../models/question';

@Component({
  selector:'app-question',
  standalone:true,
  templateUrl:'./vocabulary-question-component.html',
  styleUrl:'./vocabulary-question-component.css',
})
export class QuestionComponent{

  @Input()
  question!: Question;

  jacaTest()
  {
    
  }

}