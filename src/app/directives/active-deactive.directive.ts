import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appActiveDeactive]',
})
export class ActiveDeactiveDirective implements OnInit {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @Input() appActiveDeactive!: number;

  ngOnInit(): void {
    this.changeColr();
    // console.log('roleeeeee',this.appActiveDeactive);
  }

  changeColr() {
    if (this.appActiveDeactive ==1) {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'red');
      this.renderer.setProperty(this.el.nativeElement,'innerText','Deactivate')
      // this.renderer.setStyle(this.el.nativeElement, 'borderColor', 'black');
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'green');
      this.renderer.setStyle(this.el.nativeElement, 'borderColor', 'green');
      this.renderer.setProperty(this.el.nativeElement,'innerText','Activate')
    }
  }
}
