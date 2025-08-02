import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from "../button/button.component";
import {MatIconModule} from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent,MatIconModule, TranslateModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  content: string = 'form-btn.content'
   form!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      l_name: ['', [Validators.required, Validators.minLength(4)]],
      tel: ['', [Validators.required, Validators.pattern(/^(\+374|0)(10|11|33|41|43|44|55|77|81|82|85|86|87|88|89|91|93|94|95|96|97|98|99)\d{6}$/)]],
      email: ['', [Validators.required, Validators.pattern(/^[0-9A-Za-z\.\-]{2,}@[a-zA-Z0-9]{2,15}\.[a-zA-Z]{2,4}$/)]],
      message: ['', [Validators.required, Validators.minLength(10)]], 
    });
  }
    submit() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value); 
      this.form.reset(); 
    } else {
      this.form.markAllAsTouched();
    }
  }
}
