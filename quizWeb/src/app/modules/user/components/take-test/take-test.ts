import { ChangeDetectorRef, Component, OnInit, OnDestroy } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';
import { Test } from '../../services/test';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { UserStorage } from '../../../auth/services/user-storage';

@Component({
  selector: 'app-take-test',
  imports: [SharedModule],
  templateUrl: './take-test.html',
  styleUrl: './take-test.scss'
})
export class TakeTest implements OnInit, OnDestroy {

  questions: any[] = [];
  testId: any;

  selectedAnswers: {[key:number]:string} = {};

  timeRemaining: number = 0;
  interval: any;
  isSubmitting: boolean = false;

  constructor(
    private testService: Test,
    private activatedRoute: ActivatedRoute,
    private message: NzMessageService,
    private router: Router,
    private cdRef: ChangeDetectorRef,
  ){}

  ngOnInit(){
    this.activatedRoute.paramMap.subscribe(params => {
      this.testId = +params.get('id');

      this.testService.geTestQuestions(this.testId).subscribe(res => {
        this.questions = res.questions;
        console.log('Questions loaded:', this.questions);
        
        this.timeRemaining = res.testDto.time || 0;
        console.log('Initial time remaining:', this.timeRemaining);
        
        this.cdRef.detectChanges();

        // Only start timer if we have time remaining
        if (this.timeRemaining > 0) {
          this.startTimer();
        } else {
          console.warn('No time remaining, timer not started');
        }
      });
    });
  }

  ngOnDestroy() {
    // Clean up the interval to prevent memory leaks
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  startTimer(){
    console.log('Starting timer with time:', this.timeRemaining);
    
    // Clear any existing interval first
    if (this.interval) {
      clearInterval(this.interval);
    }
    
    this.interval = setInterval(() => {
      console.log('Timer tick:', this.timeRemaining);
      
      if(this.timeRemaining > 0){
        this.timeRemaining--;
        this.cdRef.detectChanges(); // Trigger change detection
      } else {
        console.log('Timer finished, submitting answers');
        clearInterval(this.interval);
        clearInterval(this.timeRemaining);
        this.submitAnswers();
      }
    }, 1000);
  }

  getFormattedTime(): string {
    const minutes = Math.floor(this.timeRemaining / 60);
    const seconds = this.timeRemaining % 60;

    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  onAnswerChange(questionId: number, selectedOption: string){
    this.selectedAnswers[questionId] = selectedOption;
    console.log(this.selectedAnswers);
  }

  submitAnswers(){

    if (this.isSubmitting) {
      console.log('Submission already in progress, ignoring...');
      return;
    }
    this.isSubmitting = true;
    console.log('Starting submission process...');

     // Stop the timer when submitting
    if (this.interval) {
      clearInterval(this.interval);
      console.log('Timer stopped - test submitted manually');
    }

    const answerList = Object.keys(this.selectedAnswers).map(questionId => {
      return {
        questionId: +questionId,
        selectedOption: this.selectedAnswers[questionId]
      }
    });

    const data = {
      testId: this.testId,
      userId: UserStorage.getUserId(),
      responses: answerList
    }

    this.testService.submitTest(data).subscribe(res => {
      this.message.success(
        `Test submitted successfully.`,
        {nzDuration: 5000}
      );
      console.log(res);
      this.router.navigateByUrl("/user/view-test-results");
    }, error => {
      this.message.error(
        `${error.error}`,
        {nzDuration: 5000}
      );
    });
  }
}