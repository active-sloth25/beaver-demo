import { inject, Injectable } from '@angular/core';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
  Observable,
  from,
  forkJoin,
  of,
  switchMap,
  map,
  BehaviorSubject,
  tap,
} from 'rxjs';
import { HttpService } from '../../../shared/services/http.service';
import { FOLDERS_API_ROUTES } from '../../../shared/constants/api-routes';

@Injectable({
  providedIn: 'root',
})
export class DownloadFolderService {
  private httpService = inject(HttpService);

  private totalFiles = 0;
  private downloadedFiles = 0;

  private progressSubject = new BehaviorSubject<{
    downloaded: number;
    total: number;
  }>({ downloaded: 0, total: 0 });
  public downloadProgress$ = this.progressSubject.asObservable();

  downloadFolderAsZip(rootFolder: any): Observable<void> {
    this.totalFiles = 0;
    this.downloadedFiles = 0;

    return this._countTotalFiles(rootFolder).pipe(
      tap((total) => {
        this.totalFiles = total;
        this.progressSubject.next({ downloaded: 0, total });
      }),
      switchMap(() => {
        const zip = new JSZip();
        return this._processFolderRecursive(zip, rootFolder).pipe(
          switchMap(() => from(zip.generateAsync({ type: 'blob' }))),
          map((blob) => {
            saveAs(blob, `${rootFolder.name || 'shared-folder'}.zip`);
          })
        );
      })
    );
  }

  private _countTotalFiles(folder: any): Observable<number> {
    const currentCount = (folder.files || []).length;

    const subfolderCounts$ = (folder.subFolders || []).map((sub: any) =>
      this.httpService
        .get(
          FOLDERS_API_ROUTES.FOLDER_CONTENT(sub.uuid),
          {},
          { skipAuth: true }
        )
        .pipe(switchMap((subContent: any) => this._countTotalFiles(subContent)))
    );

    return forkJoin(subfolderCounts$.length ? subfolderCounts$ : [of(0)]).pipe(
      map(
        (counts: any) =>
          currentCount + counts.reduce((a: any, b: any) => a + b, 0)
      )
    );
  }

  private _processFolderRecursive(
    zipFolder: JSZip,
    folder: any,
    path: string = ''
  ): Observable<any> {
    const currentFolderPath = path ? `${path}/${folder.name}` : folder.name;
    const currentZipFolder = zipFolder.folder(currentFolderPath);

    const fileDownloads = (folder.files || []).map((file: any) =>
      from(
        fetch(file.link)
          .then((res) => res.blob())
          .then((blob) => {
            currentZipFolder?.file(file.name, blob);
            this.downloadedFiles++;
            this.progressSubject.next({
              downloaded: this.downloadedFiles,
              total: this.totalFiles,
            });
          })
      )
    );

    const subfolderRequests = (folder.subFolders || []).map((sub: any) =>
      this.httpService
        .get(
          FOLDERS_API_ROUTES.FOLDER_CONTENT(sub.uuid),
          {},
          { skipAuth: true }
        )
        .pipe(
          switchMap((subFolderContent: any) =>
            this._processFolderRecursive(
              zipFolder,
              subFolderContent,
              currentFolderPath
            )
          )
        )
    );

    return forkJoin([
      ...fileDownloads,
      ...(subfolderRequests.length ? subfolderRequests : [of(null)]),
    ]);
  }

  downloadSingleFile(file: { link: string; name: string }): Observable<void> {
    return from(
      fetch(file.link)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Failed to fetch file: ${response.status}`);
          }
          return response.blob();
        })
        .then((blob) => {
          const blobUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = file.name;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(blobUrl);
        })
    );
  }
}
