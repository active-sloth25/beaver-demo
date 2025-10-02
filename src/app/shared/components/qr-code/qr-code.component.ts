import { Component, input } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-qr-code',
  imports: [QRCodeComponent],
  templateUrl: './qr-code.component.html',
  styleUrl: './qr-code.component.scss',
})
export class QrCodeComponent {
  codeString = input<string>('');
  width = input<number>(100);
  qrCodeDownloadLink!: SafeUrl;

  onChangeURL(url: SafeUrl) {
    this.qrCodeDownloadLink = url;
  }
}
