import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalize'
})
export class CapitalizePipe implements PipeTransform {

  transform(value: string, direction:string|null) {

    return direction=='upper'? value.toUpperCase():value[0].toUpperCase()+value.slice(1);
  }

}
