import { NgClass } from '@angular/common';
import {
  Component,
  Injector,
  OnDestroy,
  OnInit,
  forwardRef,
  inject,
  input,
  output,
} from '@angular/core';
import {
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControl,
  NgModel,
  ReactiveFormsModule,
} from '@angular/forms';
import { QuillModule, QuillModules } from 'ngx-quill';
import { Subject, takeUntil, tap } from 'rxjs';
import { getErrorMessage } from '../../../shared/utils/app.utils';

@Component({
  selector: 'app-text-editor',
  standalone: true,
  imports: [QuillModule, FormsModule, ReactiveFormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextEditorComponent),
      multi: true,
    },
  ],
  templateUrl: './text-editor.component.html',
  styleUrl: './text-editor.component.scss',
})
export class TextEditorComponent implements OnInit, OnDestroy {
  public control!: FormControl;
  public value!: any;
  destroy: Subject<void> = new Subject<void>();
  disabled!: boolean;

  private injector = inject(Injector);

  label = input<string>();
  isSubmitted = input<boolean>(false);
  placeholder = input<string>('Please enter');
  name = input.required<string>();
  required = input<boolean>(false);
  readonly = input<boolean>(false);
  size = input<string>('md');
  width = input<string>('auto');
  quillConfig = input<QuillModules>({
    toolbar: {
      container: [
        ['bold', 'italic', 'underline', 'strike'], // toggled buttons
        [{ header: 1 }, { header: 2 }], // custom button values
        [{ list: 'ordered' }, { list: 'bullet' }], // superscript/subscript
        [{ indent: '-1' }, { indent: '+1' }], // outdent/indent
      ],
    },
    keyboard: {
      bindings: {
        enter: {
          key: 13,
          handler: (range: any, context: any) => {
            return true;
          },
        },
      },
    },
  });

  inputChange = output<string | number>();
  valueChange = output();

  ngOnInit() {
    this.setComponentControl();
  }

  //Output Event function
  onInputChange(event: any) {
    const value = event?.html;
    this.onChange(value);
    this.onTouch();
    this.inputChange.emit(value);
  }

  setComponentControl(): void {
    const injectedControl = this.injector.get(NgControl);

    switch (injectedControl.constructor) {
      case NgModel: {
        const { control, update } = injectedControl as NgModel;

        this.control = control;

        this.control.valueChanges
          .pipe(
            tap((value: any) => update.emit(value)),
            takeUntil(this.destroy)
          )
          .subscribe();

        break;
      }
      case FormControlName: {
        this.control = this.injector
          .get(FormGroupDirective)
          .getControl(injectedControl as FormControlName);

        break;
      }
      default: {
        this.control = (injectedControl as FormControlDirective)
          .form as FormControl;

        break;
      }
    }
  }

  //value Accessor functions
  onChange: any = () => {};
  onTouch: any = () => {};
  private onTouched: any = () => {};
  writeValue(value: any): void {
    this.value = value;
    this.onChange(value);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onChange = fn;
  }
  registerOnDisabledChange(fn: () => void): void {
    this.onChange = fn;
  }

  showErrorMessage(control: FormControl, label: string | undefined) {
    return getErrorMessage(control, label ? label : '');
  }

  ngOnDestroy() {
    this.destroy.next();
    this.destroy.complete();
  }
}
