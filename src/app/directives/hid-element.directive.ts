import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHidElement]',
})
export class HidElementDirective {
  constructor(
    public templateRef: TemplateRef<any>,
    public viewContainer: ViewContainerRef
  ) {}

  @Input() set appHidElement(role: string) {
    // console.log('insiede directive',role)
    if (role == 'guest') {
      console.log(role);
      this.viewContainer.clear();
    } else {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }
}
