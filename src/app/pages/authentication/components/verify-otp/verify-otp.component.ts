import { Component, inject, OnInit } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take, finalize } from 'rxjs';
import { AUTH_API_ROUTES } from '../../../../shared/constants/api-routes';
import {
  AUTHENTICATION_UI_ROUTES,
  HOME_PAGE_UI_ROUTES,
  MAIN_APP_UI_ROUTES,
  MY_FILES_UI_ROUTES,
} from '../../../../shared/constants/ui-routes';
import { HttpService } from '../../../../shared/services/http.service';
import { InputComponent } from '../../../../ui-components/components/input/input.component';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import { ToastMessageService } from '../../../../shared/services/toast-message.service';
import { setItem } from '../../../../shared/utils/persistent-storage.utils';
import {
  ACCESS_TOKEN,
  AUTH_USER,
  USER_ROLE,
} from '../../../../shared/constants/app.constants';
import {
  isEmpty,
  setAccessToken,
  setAuthUser,
} from '../../../../shared/utils/app.utils';
import { PassCredentialsService } from '../../services/pass-credentials.service';

@Component({
  selector: 'app-verify-otp',
  imports: [
    InputComponent,
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
  ],
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.scss',
})
export class VerifyOtpComponent implements OnInit {
  private router = inject(Router);
  private httpService = inject(HttpService);
  private toastMessageService = inject(ToastMessageService);
  private passCredentialsService = inject(PassCredentialsService);

  otpForm!: FormGroup;
  submitLoader!: boolean;
  resendOtpLoader!: boolean;

  ngOnInit(): void {
    this.initializeForm();

    const credentials = this.passCredentialsService.getCredentials();
    if (!isEmpty(credentials) && credentials?.email && credentials?.password) {
      this.otpForm.patchValue({
        email: credentials.email,
        password: credentials.password,
      });
    } else {
      this.navigateToSignIn();
    }
  }

  initializeForm() {
    this.otpForm = new FormGroup({
      email: new FormControl(null),
      password: new FormControl(null),
      otpCode: new FormControl(null, Validators.required),
    });
  }

  getFormControl(control: string) {
    return this.otpForm.controls[control] as FormControl;
  }

  navigateToSignIn() {
    this.router.navigate([
      `${AUTHENTICATION_UI_ROUTES.MAIN}/${AUTHENTICATION_UI_ROUTES.SIGN_IN}`,
    ]);
  }

  resendOTP() {
    this.resendOtpLoader = true;
    const { email } = this.otpForm.getRawValue();
    this.httpService
      .post(
        `${AUTH_API_ROUTES.RESEND_OTP}`,
        { email, actionType: 'SIGNUP' },
        {},
        { skipAuth: true }
      )
      .pipe(
        take(1),
        finalize(() => (this.resendOtpLoader = false))
      )
      .subscribe({
        next: (res: any) => {
          this.toastMessageService.showSuccessToastMessage(
            'OTP has been sent again.Please check your email.'
          );
        },
      });
  }

  onSubmit() {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
    } else {
      this.submitLoader = true;
      this.httpService
        .post(
          `${AUTH_API_ROUTES.MAIN}/${AUTH_API_ROUTES.LOGIN}`,
          this.otpForm.getRawValue()
        )
        .pipe(
          take(1),
          finalize(() => (this.submitLoader = false))
        )
        .subscribe({
          next: (res) => {
            if (res.otpRequired) {
              this.toastMessageService.showErrorToastMessage(res?.message);
              this.otpForm.get('otpCode')?.setErrors({ invalid: true });
            } else {
              this.toastMessageService.showSuccessToastMessage(
                res?.message ?? 'Login Successful!'
              );

              setItem(ACCESS_TOKEN, res?.accessToken); // set access token
              setItem(USER_ROLE, res?.role);

              this.router.navigate([
                `${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
              ]);
            }
          },
        });
    }
  }
}
