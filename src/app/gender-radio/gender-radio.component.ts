import { Component, OnInit } from '@angular/core';
import { FieldType } from '@ngx-formly/core';

@Component({
  selector: 'app-gender-radio',
  templateUrl: './gender-radio.component.html',
  styleUrl: './gender-radio.component.css',
})
export class GenderRadioComponent extends FieldType implements OnInit {
  public options11:any=[]
  ngOnInit(): void {
    this.options11 = this.to.options;
    console.log('ewewew', this.options11);
    console.log(this.to.label)
    console.log(this.to.placeholder)
  }
}
