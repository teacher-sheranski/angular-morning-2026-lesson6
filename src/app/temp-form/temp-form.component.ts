import { Component, ElementRef, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MaterialModule } from '../material/material-module';
import { User } from '../shared/user';

@Component({
  selector: 'app-temp-form',
  imports: [FormsModule, MaterialModule],
  templateUrl: './temp-form.component.html',
  styleUrl: './temp-form.component.scss',
})
export class TempFormComponent {
  // @ViewChild('myForm')
  // myForm111:NgForm;
  // myForm111 = viewChild<ElementRef<HTMLFormElement>>('myForm');

  newUser: User = {
    username: '',
    password: '',
    email: '',
    height: 0,
    bornDate: new Date()
  };

  // addUser() {
  //   console.log(this.myForm111());
  // }

  addUser(frm: NgForm) {
    console.log(frm);
  }
}
