import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PassCredentialsService {
  constructor() {}

  private credentials!: { email: string; password: string };

  getCredentials() {
    return this.credentials;
  }

  setCredentials(data: { email: string; password: string }) {
    this.credentials = data;
  }

  deleteCredentials() {
    this.credentials = { email: '', password: '' };
  }
}
