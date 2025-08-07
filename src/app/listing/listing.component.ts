import {
  AfterViewInit,
  Component,
  inject,
  OnInit,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import {} from '../../assets/'
type row={
  title:string;
  image:string;
  copiesNo:number;
  ISBN:number;
  publisher:string;
}
@Component({
  selector: 'app-listing',
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class ListingComponent<T> implements AfterViewInit {
  public rows: T[] = [];
  public displayRows: T[] = [];
  public columns: any[] = [];
  public len = 0;
  public sanitizer: DomSanitizer;
  public entity: string = '';
  public rowData:row;
 
  @ViewChild('imgTpl', { static: false }) imgTpl!: TemplateRef<any>;
  @ViewChild('deletee', { static: false }) deletee!: TemplateRef<any>;
  @ViewChild('update', { static: false }) update!: TemplateRef<any>;
  @ViewChild('modalWindow') modalWindow!: TemplateRef<any>;

  constructor(public modalWind: NgbModal, public router: Router) {}

  sendData(data: T[], cols: any[]) {
    console.log('cooooooools',cols)
        console.log('dataaaaaaaa',data)

    this.rows = data;
    this.columns = cols;
    this.len = this.rows.length;
    this.displayRows = this.rows;
    this.updateDisplayedRows();
  }

  ngAfterViewInit(): void {}

  page = {
    offset: 0,
    limit: 39,
  };

  updateDisplayedRows() {
    const start = this.page.offset * this.page.limit;
    const end = start + this.page.limit;
    this.displayRows = this.rows.slice(start, end);
  }

  // Handle page changes
  onPage(event: any) {
    this.page.offset = event.offset; // Update the page offset
    this.updateDisplayedRows(); // Update displayed rows
  }
  onRowActivate(activate: any) {


    console.log('activate',activate.row)
    this.rowData=activate.row;
    if (activate.type == 'click') {
      // console.log(activate);
      this.modalWind.open(this.modalWindow, {
        // backdrop: 'static',
        // keyboard: false,
      });
    }
  }
  getSafeUrl(url: any): SafeUrl {
    // console.log('urrrrrrr',url)
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }
  addEntity() {
    // console.log('added', this.entity);
    if (this.entity == 'User') {
      this.router.navigate(['users-list/add-new-user'])
    }
    else if(this.entity=='Book')
    {
      this.router.navigate(['add-book'])
    }
  }
  deleteBook2(id:any)
  {
    console.log(id)

  }
}
