import { ChangeDetectorRef, Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Test } from '../../services/test';

@Component({
  selector: 'app-dashboard',
  imports: [SharedModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  tests = [];

  constructor(private notification: NzNotificationService,
              private cd: ChangeDetectorRef,
              private testService: Test
  ){}

  ngOnInit(){
    this.getAllTests();
  }

  getAllTests(){
    this.testService.getAllTest().subscribe(res=>{
      // console.log(res);
      this.tests = res;
      this.cd.detectChanges();
      }, error=>{
        this.notification
        .error(
          'ERROR',
          `Something went wrong, try again.`,
          {nzDuration: 5000}
        );
    });
  }

  getFormattedTime(time): string{
    const minutes = Math.floor(time/60);
    const seconds = time % 60;
    return `${minutes} minutes ${seconds} seconds`;
  }
}
