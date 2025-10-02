import { HttpClient, HttpEvent, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { setQueryParams } from '../utils/app.utils';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private http = inject(HttpClient);

  get<T>(
    url: string,
    params?: Record<string, any>,
    options: { skipAuth?: boolean } = {}
  ): Observable<T> {
    const queryOptions = setQueryParams(params);

    const headers = new HttpHeaders(
      options.skipAuth ? { 'X-Skip-Auth': 'true' } : {}
    );

    return this.http.get<T>(`${environment.BACKEND_URL}/${url}`, {
      ...queryOptions,
      headers,
    });
  }

  getWithProgress<T>(
    url: string,
    params?: Record<string, any>,
    options: { skipAuth?: boolean } = {}
  ): Observable<HttpEvent<T>> {
    const queryOptions = setQueryParams(params);

    const headers = new HttpHeaders(
      options.skipAuth ? { 'X-Skip-Auth': 'true' } : {}
    );

    return this.http.get<T>(`${environment.BACKEND_URL}/${url}`, {
      ...queryOptions,
      headers,
      reportProgress: true,
      observe: 'events',
    });
  }

  post<T>(
    url: string,
    body: T,
    params?: Record<string, any>,
    options: { skipAuth?: boolean } = {}
  ): Observable<T> {
    const queryOptions = setQueryParams(params);

    const headers = new HttpHeaders(
      options.skipAuth ? { 'X-Skip-Auth': 'true' } : {}
    );
    return this.http.post<T>(`${environment.BACKEND_URL}/${url}`, body, {
      ...queryOptions,
      headers,
    });
  }

  put<T>(url: string, body: T, params?: Record<string, any>): Observable<T> {
    return this.http.put<T>(
      `${environment.BACKEND_URL}/${url}`,
      body,
      setQueryParams(params)
    );
  }

  patch<T>(url: string, body?: T, params?: Record<string, any>): Observable<T> {
    return this.http.patch<T>(
      `${environment.BACKEND_URL}/${url}`,
      body,
      setQueryParams(params)
    );
  }
  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(`${environment.BACKEND_URL}/${url}`);
  }

  fileUpload(url: string, body: any, option: any): Observable<any> {
    return this.http.post<any>(
      `${environment.BACKEND_URL}/${url}`,
      body,
      option
    );
  }

  postBlob<T>(
    url: string,
    body: T,
    params?: Record<string, any>
  ): Observable<Blob> {
    return this.http.post<T>(`${environment.BACKEND_URL_PDF}/${url}`, body, {
      ...setQueryParams(params),
      responseType: 'blob' as 'json',
    }) as Observable<Blob>;
  }
}
