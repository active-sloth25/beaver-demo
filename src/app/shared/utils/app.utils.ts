import {
  AbstractControl,
  FormControl,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import {
  ACCESS_TOKEN,
  AUTH_USER,
  COMPANY_NAME,
  CURRENT_FOLDER,
  FOLDER_HISTORY,
  PREVIOUS_FOLDER,
  ROOT_FOLDER,
  USER_ROLE,
} from '../constants/app.constants';
import { HttpParams } from '@angular/common/http';
import { deleteItem, getItem } from './persistent-storage.utils';

export function setAccessToken(token: string) {
  localStorage.setItem(ACCESS_TOKEN, token);
}

export function setAuthUser(user: any) {
  localStorage.setItem(AUTH_USER, JSON.stringify(user));
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN);
}

export function getAuthUser() {
  return localStorage.getItem(AUTH_USER);
}

export function deleteAuthUser() {
  localStorage.removeItem(AUTH_USER);
}

export function deleteAccessToken() {
  localStorage.removeItem(ACCESS_TOKEN);
}

export function clearLocalStorage() {
  deleteAccessToken();
  deleteItem(USER_ROLE);
}

export function setJWTToken(): Record<string, string | string[]> {
  return { Authorization: `Bearer ${getItem(ACCESS_TOKEN)}` };
}

export function getErrorMessage(control: FormControl, label: string) {
  let errorMessage = '';
  const labelText = label ? label : 'Field';
  if (control.hasError('required')) {
    errorMessage = `${labelText} is required`;
  } else if (control.hasError('email')) {
    errorMessage = `Enter a valid email address`;
  } else if (control.hasError('minlength')) {
    errorMessage = `${labelText} should have minimum ${
      control.getError('minlength').requiredLength
    } characters `;
  } else if (control.hasError('maxlength')) {
    errorMessage = `${labelText} should have maximum ${
      control.getError('maxlength').requiredLength
    } characters`;
  } else if (control.hasError('passwordNoMatch')) {
    errorMessage = `${labelText} doesnot match with password`;
  } else if (control.hasError('minAge')) {
    errorMessage = `Age must be at least 18 years old`;
  } else if (control.hasError('min')) {
    errorMessage = `${labelText} should have minimum ${
      control.getError('min').min
    } `;
  } else if (control.hasError('invalid')) {
    errorMessage = `${labelText} is invalid `;
  } else if (control.hasError('pattern')) {
    errorMessage = `${labelText} is invalid `;
  }
  return errorMessage;
}

// -------------- set query params -------------
export function setQueryParams(params?: Record<string, any>) {
  return params ? { params: new HttpParams({ fromObject: params }) } : {};
}

//  ----------------- confirm password validotr for reactive forms ---------------
export const confirmPasswordValidator = (
  firstControlName: string,
  secondControlName: string
): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const firstControl = control.get(firstControlName);
    const secondControl = control.get(secondControlName);

    if (secondControl?.value && secondControl.value !== firstControl?.value) {
      secondControl.setErrors({ passwordNoMatch: true });
    }
    return null;
  };
};

export const isEmpty = (obj: any) =>
  obj &&
  typeof obj === 'object' &&
  !Array.isArray(obj) &&
  Object.keys(obj).length === 0;
