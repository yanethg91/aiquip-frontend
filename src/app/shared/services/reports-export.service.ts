import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { gql } from 'apollo-angular';

// Mutation para exportar reportes
const GENERATE_REPORT = gql`
  mutation generateReport($input: ReportInput!) {
    generateReport(input: $input) {
      pdf
      xls
    }
  }
`;

export interface ReportExportData {
  fileName: string;
  data?: any;
}

export interface ReportExportResult {
  pdf?: string;
  xls?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ReportsExportService {
  constructor(private apollo: Apollo) {}

  /**
   * Exporta un reporte usando el microservicio de Jasper
   * @param reportData - Datos del reporte a generar
   * @returns Observable con los archivos PDF y Excel en base64
   */
  exportReport(reportData: ReportExportData): Observable<ReportExportResult> {
    return this.apollo
      .mutate<{ generateReport: ReportExportResult }>({
        mutation: GENERATE_REPORT,
        variables: {
          input: {
            fileName: reportData.fileName,
            data: reportData.data ? JSON.stringify(reportData.data) : undefined,
          },
        },
      })
      .pipe(
        map((result) => {
          if (result.data?.generateReport) {
            return result.data.generateReport;
          }
          throw new Error('Error generating report');
        })
      );
  }

  /**
   * Descarga un archivo desde base64
   * @param base64Data - Datos en base64
   * @param filename - Nombre del archivo
   * @param mimeType - Tipo MIME del archivo
   */
  downloadFile(base64Data: string, filename: string, mimeType: string): void {
    try {
      // Convertir base64 a blob
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: mimeType });
      
      // Crear enlace de descarga
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      
      // Limpiar
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading file:', error);
      alert('Error al descargar el archivo');
    }
  }

  /**
   * Exporta y descarga automáticamente el reporte en Excel
   * @param reportData - Datos del reporte
   * @param filename - Nombre base del archivo (sin extensión)
   */
  exportToExcel(reportData: ReportExportData, filename: string): void {
    this.exportReport(reportData).subscribe({
      next: (result) => {
        if (result.xls) {
          this.downloadFile(
            result.xls,
            `${filename}.xlsx`,
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          );
        } else {
          alert('No se pudo generar el archivo Excel');
        }
      },
      error: (error) => {
        console.error('Error exporting report:', error);
        alert('Error al exportar el reporte: ' + (error.message || 'Error desconocido'));
      },
    });
  }

  /**
   * Exporta y descarga automáticamente el reporte en PDF
   * @param reportData - Datos del reporte
   * @param filename - Nombre base del archivo (sin extensión)
   */
  exportToPdf(reportData: ReportExportData, filename: string): void {
    this.exportReport(reportData).subscribe({
      next: (result) => {
        if (result.pdf) {
          this.downloadFile(result.pdf, `${filename}.pdf`, 'application/pdf');
        } else {
          alert('No se pudo generar el archivo PDF');
        }
      },
      error: (error) => {
        console.error('Error exporting report:', error);
        alert('Error al exportar el reporte: ' + (error.message || 'Error desconocido'));
      },
    });
  }
}
