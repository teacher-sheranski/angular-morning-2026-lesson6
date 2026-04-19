import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../material/material-module';
import { User } from '../shared/user';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, MaterialModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.scss',
})
export class ReactiveFormComponent {
  userForm: FormGroup;

  constructor() {
    // AbstractControl
    // FormControl
    // FormGroup
    // FormArray

    this.userForm = new FormGroup({
      username: new FormControl('', Validators.required),
      passwordG: new FormGroup({
        password: new FormControl('', [
          Validators.minLength(5),
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
          )]),
        confirmPassword: new FormControl(),
      }),
      email: new FormControl('', Validators.email),
      height: new FormControl('', [Validators.min(1), Validators.max(2)]),
      bornDate: new FormControl('', Validators.min(Date.now())),
      chilren: new FormArray([new FormGroup({
        name: new FormControl(),
        age: new FormControl()
      })])
    });
  }

  addUser() {
    console.log(this.userForm);
    console.log(this.userForm.value);
    const u: User = this.userForm.value as User;
    // const u: User = this.userForm.value;
    // console.log(u);
  }
}
