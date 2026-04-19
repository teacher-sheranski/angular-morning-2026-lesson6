import { Component } from '@angular/core';
import { ReactiveFormComponent } from "./reactive-form/reactive-form.component";
import { SimpleReactiveFormComponent } from "./simple-reactive-form/simple-reactive-form.component";

@Component({
  selector: 'app-root',
  imports: [SimpleReactiveFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
