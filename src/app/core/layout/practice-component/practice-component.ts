import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Practice } from '../../models/practice';
import { PracticeService } from '../../services/practice.service';

@Component({
  selector: 'app-practice-component',
  imports: [ RouterLink ],
  templateUrl: './practice-component.html',
  styleUrl: './practice-component.css',
})
export class PracticeComponent {

  private practiceService = inject(PracticeService);
  practices: Practice[] = [];

  ngOnInit()
  {
    this.practiceService.getLessons().subscribe(data => {this.practices = data});
  }
openPractice(url: string)
{

}



}
