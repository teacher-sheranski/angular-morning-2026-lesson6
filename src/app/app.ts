import { Component } from '@angular/core';
import { ReactiveFormComponent } from "./reactive-form/reactive-form.component";

@Component({
  selector: 'app-root',
  imports: [ReactiveFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
