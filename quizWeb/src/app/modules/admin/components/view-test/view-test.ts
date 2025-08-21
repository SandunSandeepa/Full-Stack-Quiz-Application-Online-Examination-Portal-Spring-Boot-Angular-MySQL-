import { ChangeDetectorRef, Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { Admin } from '../../services/admin';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-test',
  imports: [SharedModule],
  templateUrl: './view-test.html',
  styleUrl: './view-test.scss'
})
export class ViewTest {

  questions: any[] = [];
  testId: any;

  constructor(private adminService: Admin,
    private cdRef: ChangeDetectorRef,
    private activatedRoute: ActivatedRoute){}

  ngOnInit(){
    this.activatedRoute.paramMap.subscribe(params=>{
      this.testId= +params.get('id');

      this.adminService.geTestQuestions(this.testId).subscribe(res=>{
        this.questions = res.questions;
        console.log(this.questions);
        this.cdRef.detectChanges();
      })
    })
  }
}
