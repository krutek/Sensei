import { Injectable } from "@angular/core";
import { Practices } from "../mock-data/lessons.mock";
import { Observable, of } from "rxjs";
import { Practice } from "../models/practice";

@Injectable({
  providedIn: 'root'
})
export class PracticeService {

  getLessons(): Observable<Practice[]> {
    return of(Practices);
  }

  getLesson(id: Number): Observable<Practice | undefined> {
    return of(
      Practices.find(l => l.id === id)
    );
  }

}