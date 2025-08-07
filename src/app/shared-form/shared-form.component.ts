import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Book } from '../data';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Data } from '../../data.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';

function mustBeSixDigit(control: AbstractControl): ValidationErrors | null {
  const value = control.value ? control.value.toString() : '';
  if (value.length >= 6) {
    console.log('length', value.length);
    return null;
  } else {
    return { unvalid: 'this is unvalid length' };
  }
}
function positiveNumber(control: AbstractControl): ValidationErrors | null {
  return control.value <= 0 ? { unvalid: 'the number is unvalid' } : null;
}
@Component({
  selector: 'app-shared-form',
  templateUrl: './shared-form.component.html',
  styleUrl: './shared-form.component.css',
})
export class SharedFormComponent implements OnInit {
  public myForm!: FormGroup;
  public selectedFile: File | null = null;
  public ISBN: boolean = true;
  public avatarURL = '../../assets/735975.png';
  public imageName = '';
  public bookName = '';
  @Input() book1: Book | undefined;
  @Input() mode!: string;
  @Input() reset!: string;
  @Output() sendAdditionElement = new EventEmitter<any>();
  @Output() sendUpdateElement = new EventEmitter<any>();

  public data = inject(Data);

  public previewURL: string | ArrayBuffer | null = null;
  public summaryLength = 25;
  public currentLength: string = '';
  public nameAndXbutton: boolean = false;
  public displayFileInput: boolean = false;
  public uploadedFile: File | null = null;
  public categories = ['first', 'second', 'third'];

  dropdownList = [];
  selectedItems = [];
  dropdownSettings = {};

  constructor(
    public toastr: ToastrService,
    public router: Router,
    public sanitize: DomSanitizer,
    public modalService: NgbModal
  ) {}
  ngOnInit(): void {
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'index',
      textField: 'target',
      selectAllText: 'Select All',
      unSelectAllText: 'Unselect All',
      itemsShowLimit: 7,
      allowSearchFilter: true,
    };
    setTimeout(() => {
      this.dropdownList = [
        { index: 1, target: 'Children' },
        { index: 2, target: 'Young' },
        { index: 3, target: 'Adults' },
        { index: 4, target: 'Seniors' },
      ];
    }, 500);

    this.myForm = new FormGroup({
      uuid: new FormControl(''),
      imageName: new FormControl(null, {
        // validators: [Validators.required],
      }),
      bookName: new FormControl(null, {
        validators: [Validators.required],
      }),
      numOfCopies: new FormControl(null, {
        validators: [Validators.required, positiveNumber],
      }),

      title: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(30),
        ],
      }),
      ISBN: new FormControl('', {
        validators: [Validators.required, mustBeSixDigit],
      }),
      author: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(30),
        ],
      }),
      publisher: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(30),
        ],
      }),
      summary: new FormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(50),
        ],
      }),
      category: new FormControl('first', {
        validators: [Validators.required],
      }),
      dropdownField: new FormControl(),
    });
  }
  changeMe(value: string) {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['book1'] && this.myForm) {
      this.selectedItems = JSON.parse(changes['book1'].currentValue.target);
      console.log('chnages',changes['book1'])

      const currentBook = changes['book1'].currentValue;
      this.imageName = currentBook.imageName;
      this.bookName = currentBook.bookFileName;
      if (currentBook) {
        this.myForm.patchValue(currentBook);
        this.myForm.patchValue({'imageName':this.imageName})
        this.myForm.patchValue({'bookName':this.bookName})
      }
      if (this.mode == 'update' && currentBook.imageName != '') {
        this.nameAndXbutton = true;
      } else if (this.mode == 'update' && currentBook.bookFileName == '') {
        this.displayFileInput = true;
      }
    }
  }
  onImagePicked(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFile = file;
      const reader = new FileReader();
      console.log('selected fileeeeee', this.selectedFile);
      const extension = this.selectedFile.name.substring(
        this.selectedFile.name.indexOf('.') + 1
      );
      if (!['jpg', 'png', 'jpeg'].includes(extension)) {
        this.toastr.error('The uploaded file is not image', 'Error', {
          positionClass: 'toast-top-center',
        });
        const fileElement = document.getElementById(
          'image'
        ) as HTMLInputElement;
        fileElement.value = '';
        return;
      }
      reader.onload = () => (this.previewURL = reader.result);
      reader.readAsDataURL(this.selectedFile);
      this.myForm.patchValue({
        imageName: this.selectedFile,
      });
    }
  }
  onFilePicked(event: Event) {
    const myFile = event.target as HTMLInputElement;
    if (myFile.files && myFile.files.length > 0) {
      this.uploadedFile = myFile.files[0];
      let extension = this.uploadedFile.name.substring(
        this.uploadedFile.name.lastIndexOf('.') + 1
      );
      if (extension != 'pdf') {
        this.toastr.error(
          'The uploaded file should be in PDF format only',
          'Error',
          {
            positionClass: 'toast-top-center',
          }
        );
        const uploaded = document.getElementById(
          'uploadedBook'
        ) as HTMLInputElement;
        uploaded.value = '';
        return;
      }
      this.myForm.patchValue({ bookName: this.uploadedFile.name });
    }
  }

  validations(controlName: string) {
    const control = this.myForm.get(controlName);

    return control.dirty && control.invalid;
  }

  sanitizeUrl() {
    const url = this.imageName
      ? this.data.imageURL + this.imageName
      : this.avatarURL;

    return this.sanitize.bypassSecurityTrustUrl(url);
  }
  stringLength() {
    return this.myForm.get('summary').value.length;
  }

  deleteUploadedImage() {
    const file = document.getElementById('image') as HTMLInputElement;
    const modalRef = this.modalService.open(ConfirmationModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });
    modalRef.componentInstance.title = 'Confirmation';
    modalRef.componentInstance.message =
      'Are you sure you want to remove this?';

    modalRef.result.then(
      (res) => {
        if (res) {
          this.myForm.patchValue({
            fileName: '',
          });
          this.imageName = '';
          this.nameAndXbutton = false;
        }
      },
      (reason) => {
        if (reason) {
          console.log('reason', reason);
        }
      }
    );
  }
  deleteUploadedBook() {
    const file = document.getElementById('uploadedBook') as HTMLInputElement;
    const modalRef = this.modalService.open(ConfirmationModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });
    (modalRef.componentInstance.title = 'Confirmation'),
      (modalRef.componentInstance.message =
        'Are you sure you want to delete this file?');

    modalRef.result.then(
      (result) => {
        if (result) {
          this.myForm.patchValue({ bookName: '' });
          this.bookName = '';
        }
      },
      (reason) => {
        if (reason) {
          console.log('not deleted');
        }
      }
    );
  }

  onSubmit() {
    const formData = new FormData();

    if (this.myForm.valid) {
      formData.append('title', this.myForm.get('title')?.value);
      formData.append('ISBN', this.myForm.get('ISBN')?.value);
      formData.append('author', this.myForm.get('author')?.value);
      formData.append('publisher', this.myForm.get('publisher')?.value);
      formData.append('summary', this.myForm.get('summary')?.value);
      formData.append('numOfCopies', this.myForm.get('numOfCopies')?.value);
      formData.append('category', this.myForm.get('category')?.value);
      formData.append(
        'target',
        JSON.stringify(this.myForm.get('dropdownField')?.value)
      );

      if (this.selectedFile) {
        formData.append('imageName', this.selectedFile, this.selectedFile.name);
      } else {
        formData.append('imageName', this.imageName);
      }
      if (this.uploadedFile) {
        formData.append('bookName', this.uploadedFile, this.uploadedFile.name);
      } else {
        formData.append('bookName', this.bookName);
      }
      if (this.mode == 'add') {
        formData.append('uuid', uuidv4());
        this.sendAdditionElement.emit(formData);
      } else if (this.mode == 'update') {
        formData.append('uuid', this.myForm.get('uuid')?.value);

        this.sendUpdateElement.emit(formData);
      }

      const fileElement = document.getElementById('image') as HTMLInputElement;
      if (fileElement) {
        fileElement.value = '';
      }

      if (this.reset) {
        this.myForm.reset();
      }
      this.router.navigate(['']);
    } else {
      console.log(this.myForm.value)
      this.toastr.error('Pleas complete all of the required fields', 'Error', {
        positionClass: 'toast-top-center',
      });
    }
  }
}
