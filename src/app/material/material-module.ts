import { NgModule } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

const modules = [
  MatFormFieldModule, MatInputModule, MatButtonModule,
  MatDatepickerModule
];

@NgModule({
  declarations: [],
  providers: [provideNativeDateAdapter()],
  imports: [...modules],
  exports: modules
})
export class MaterialModule {}
