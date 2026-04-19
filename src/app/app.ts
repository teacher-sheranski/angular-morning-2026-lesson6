import { Component } from '@angular/core';
import { TempFormComponent } from "./temp-form/temp-form.component";

@Component({
  selector: 'app-root',
  imports: [TempFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
