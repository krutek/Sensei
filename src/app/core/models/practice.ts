import { Question } from "./question";
import { Vocabulary } from "./vocabulary";

export interface Practice {
    id: number;
    title: string;
    description: string;
    vocabulary: Vocabulary[];
    questions: Question[];
}