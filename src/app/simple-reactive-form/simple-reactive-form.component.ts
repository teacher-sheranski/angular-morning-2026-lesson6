import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from "../material/material-module";

@Component({
  selector: 'app-simple-reactive-form',
  imports: [MaterialModule, ReactiveFormsModule],
  templateUrl: './simple-reactive-form.component.html',
  styleUrl: './simple-reactive-form.component.scss',
})
export class SimpleReactiveFormComponent {
  fb = inject(FormBuilder);

  userForm = this.fb.group({
    username: this.fb.control('', Validators.required),
    passwordG: this.fb.group({
      password: this.fb.control('', [
        Validators.minLength(5),
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
        )]),
      confirmPassword: '',
    }),
    email: this.fb.control('', Validators.email),
    height: this.fb.control('', [Validators.min(1), Validators.max(2)]),
    bornDate: this.fb.control('', Validators.min(Date.now())),
    children: this.fb.array([
      this.fb.group({
        name: '',
        age: ''
      })])
  });

  // FormArrayהמרת הפקד ל
  // כדי שנוכל לעבור עליו בלולאה
  get childrenArr(): FormArray {
    return this.userForm.controls['children'] as FormArray;
  }

  addUser() {
    console.log(this.userForm);
    console.log(this.userForm.value);
  }

  addChild() {
    this.childrenArr.push(this.fb.group({
      name: '',
      age: ''
    }))
  }
}
