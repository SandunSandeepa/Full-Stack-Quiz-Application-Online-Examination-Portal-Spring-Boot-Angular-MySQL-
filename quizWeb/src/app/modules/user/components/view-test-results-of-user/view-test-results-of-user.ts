import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { Test } from '../../services/test';

@Component({
  selector: 'app-view-test-results-of-user',
  imports: [SharedModule],
  templateUrl: './view-test-results-of-user.html',
  styleUrl: './view-test-results-of-user.scss'
})
export class ViewTestResultsOfUser {

  dataSet: any;

  constructor(private testService: Test){}

  ngOnInit(){
    this.getTestResults();
  }

  getTestResults(){
    this.testService.getMyTestResults().subscribe(res=>{
      this.dataSet = res;
      console.log(this.dataSet);
    });
  }
}
