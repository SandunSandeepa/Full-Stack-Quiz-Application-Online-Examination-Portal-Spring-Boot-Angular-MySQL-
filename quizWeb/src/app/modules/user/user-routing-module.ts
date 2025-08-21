import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { TakeTest } from './components/take-test/take-test';
import { ViewTestResultsOfUser } from './components/view-test-results-of-user/view-test-results-of-user';

const routes: Routes = [
  {path:'dashboard', component: Dashboard},
  {path:'take-test/:id', component: TakeTest},
  {path:'view-test-results', component: ViewTestResultsOfUser}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
