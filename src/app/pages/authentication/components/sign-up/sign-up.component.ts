import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { take, finalize } from 'rxjs';
import { AUTH_API_ROUTES } from '../../../../shared/constants/api-routes';
import { AUTHENTICATION_UI_ROUTES } from '../../../../shared/constants/ui-routes';
import { HttpService } from '../../../../shared/services/http.service';
import { ToastMessageService } from '../../../../shared/services/toast-message.service';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import { InputComponent } from '../../../../ui-components/components/input/input.component';
import {
  MAX_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  RESPONSE_CODES,
  USER_ROLES,
} from '../../../../shared/constants/app.constants';
import {
  clearLocalStorage,
  confirmPasswordValidator,
} from '../../../../shared/utils/app.utils';
import { PassCredentialsService } from '../../services/pass-credentials.service';

@Component({
  selector: 'app-sign-up',
  imports: [
    InputComponent,
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
  ],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss',
})
export class SignUpComponent {
  private router = inject(Router);
  private httpService = inject(HttpService);
  private toastMessageService = inject(ToastMessageService);
  private passCredentialsService = inject(PassCredentialsService);

  signinForm!: FormGroup;
  submitLoader!: boolean;
  passwordType!: string;
  confirmPasswordType!: string;

  ngOnInit(): void {
    this.passwordType = 'password';
    this.confirmPasswordType = 'password';
    clearLocalStorage();
    this.initializeForm();
  }

  initializeForm() {
    this.signinForm = new FormGroup(
      {
        firstName: new FormControl(
          null,
          Validators.compose([
            Validators.required,
            Validators.maxLength(MAX_NAME_LENGTH),
          ])
        ),
        lastName: new FormControl(
          null,
          Validators.compose([
            Validators.required,
            Validators.maxLength(MAX_NAME_LENGTH),
          ])
        ),
        email: new FormControl(
          null,
          Validators.compose([Validators.required, Validators.email])
        ),
        companyName: new FormControl(
          null,
          Validators.compose([
            Validators.required,
            Validators.maxLength(MAX_NAME_LENGTH),
          ])
        ),
        password: new FormControl(
          null,
          Validators.compose([
            Validators.required,
            Validators.minLength(MIN_PASSWORD_LENGTH),
          ])
        ),
        confirmPassword: new FormControl(null, Validators.required),
      },
      { validators: confirmPasswordValidator('password', 'confirmPassword') }
    );
  }

  getFormControl(control: string) {
    return this.signinForm.controls[control] as FormControl;
  }

  changePasswordType(inputType: any, field: string) {
    if (field === 'password') {
      this.passwordType = inputType;
    }

    if (field === 'confirmPassword') {
      this.confirmPasswordType = inputType;
    }
  }

  navigateToSignIn() {
    this.router.navigate([
      `${AUTHENTICATION_UI_ROUTES.MAIN}/${AUTHENTICATION_UI_ROUTES.SIGN_IN}`,
    ]);
  }

  onSubmit() {
    if (this.signinForm.invalid) {
      this.signinForm.markAllAsTouched();
    } else {
      this.submitLoader = true;
      const { email, password } = this.signinForm.getRawValue();

      this.httpService
        .post(
          `${AUTH_API_ROUTES.MAIN}/${AUTH_API_ROUTES.SIGNUP}`,
          this.signinForm.getRawValue()
        )
        .pipe(
          take(1),
          finalize(() => (this.submitLoader = false))
        )
        .subscribe({
          next: (res: any) => {
            if (res?.code === RESPONSE_CODES.SIGNUP_SUCCESS) {
              this.signinForm.reset();
              this.toastMessageService.showSuccessToastMessage(
                'OTP has been send to your email. Please check!'
              );
              this.passCredentialsService.setCredentials({
                email,
                password,
              });
              this.router.navigate([
                `${AUTHENTICATION_UI_ROUTES.MAIN}/${AUTHENTICATION_UI_ROUTES.VERIFY_OTP}`,
              ]);
            } else {
              this.toastMessageService.showErrorToastMessage(
                res?.message ?? 'Error while processing data.'
              );
            }
          },
        });
    }
  }
}
