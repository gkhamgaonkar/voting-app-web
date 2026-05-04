import { Routes } from '@angular/router';
import { AddVotingQuestionComponent } from './add-voting-question/add-voting-question.component';
import { DisplayVotingQuestionComponent } from './display-voting-question/display-voting-question.component';

export const routes: Routes = [
  { path: 'add', component: AddVotingQuestionComponent },
  { path: 'show', component: DisplayVotingQuestionComponent }
];
