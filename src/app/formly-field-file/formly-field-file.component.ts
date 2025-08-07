import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  input,
  ViewChild,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldType } from '@ngx-formly/core';

@Component({
  selector: 'app-formly-field-file',
  templateUrl: './formly-field-file.component.html',
  styleUrl: './formly-field-file.component.css',
})
export class FormlyFieldFileComponent extends FieldType {
  constructor(private cdr: ChangeDetectorRef) {
    super();
  }
  // onFileChange(event: Event) {
  //   const input = event.target as HTMLInputElement;
  //   console.log('innnnput', input.value);
  //   if (input.files && input.files.length > 0) {
  //     console.log('innnnput', input.files);
  //     const file = input.files[0];
  //     this.formControl.setValue(file);
  //   } else {
  //     this.formControl.setValue(null);
  //   }
  // }

  resetFileInput() {
    this.formControl.setValue(null);
  }
}
