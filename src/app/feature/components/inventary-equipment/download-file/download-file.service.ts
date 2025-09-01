import { inject, Injectable } from '@angular/core';
import { UploadService } from '@shared/components/upload/upload.service';
import { take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DownloadFileService {
  public uploadService: UploadService = inject(UploadService);
  downloadFile(id: string) {
    this.uploadService
      .downloadFile(id)
      .pipe(take(1))
      .subscribe({
        next: (data) => {
          console.log('Datos recuperados... ', data);

          let base64Data = data.document;
          base64Data = base64Data.trim();

          // Eliminar posibles prefijos data:application/pdf;base64,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          if (base64Data.includes('base64,')) {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
            base64Data = base64Data.split('base64,')[1];
          }

          // Limpiar espacios en blanco y saltos de línea
          // eslint-disable-next-line @typescript-eslint/no-unsafe-call
          base64Data = base64Data.replace(/\s/g, '');

          try {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length);

            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }

            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;

            const now = new Date();
            const name = `Aiquip_${now.getDate()}${now.getMonth() + 1}_${now.getFullYear()}`;

            a.download = `${name}.pdf`;
            document.body.appendChild(a);
            a.click();

            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          } catch (error) {
            console.error('Error al decodificar Base64:', error);
          }
        },
        error: (err) => {
          console.log('Error descargando archivo...', err);
        },
      });
  }
}
