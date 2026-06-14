import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'JobFormAppl';
  submitted = false
  skills = {
    html : false,
    css : false,
    js : false,
    angular : false
  }
@ViewChild('JobForm') JobForm !: NgForm

  isSkillSelect () : boolean {
    return Object.values(this.skills).some(s => s)
  }

  onjobsubmit(){
    this.submitted = true

    if(this.JobForm.invalid){
      return this.JobForm.control.markAllAsTouched()
    }
    console.log(this.JobForm.value);

    if(!this.isSkillSelect()){
      return ;
    }
    this.JobForm.reset()
  }
}

