import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { HttpService } from '../services/http.service';
import { FOLDERS_API_ROUTES } from '../constants/api-routes';
import { take } from 'rxjs';

export const getRootContentResolver: ResolveFn<boolean> = (route, state) => {
  const httpService = inject(HttpService);
  return httpService.get(FOLDERS_API_ROUTES.FOLDER_ROOT);
};
