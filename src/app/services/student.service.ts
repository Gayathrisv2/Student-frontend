import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseUrl = 'http://localhost:8081/api';
  private documentUrl = 'http://localhost:8081/document';

  constructor(private http: HttpClient) {}

  // ✅ Register
  registerStudent(student: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/register`,
      student
    );
  }

  // ✅ Get All Students
  getAllStudents(): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:8081/students/viewall`);
  }

  // ✅ Download PDF
  downloadPdf(): Observable<Blob> {
    return this.http.get(
      'http://localhost:8081/students/export-pdf',
      { responseType: 'blob' }
    );
  }

  // ✅ Download Excel
  downloadExcel(): Observable<Blob> {
    return this.http.get(
      'http://localhost:8081/students/export',
      { responseType: 'blob' }
    );
  }

  // ✅ Upload Document (FIXED PROPERLY)
  uploadDocument(documentName: string, base64: string): Observable<string> {

    const studentId = sessionStorage.getItem('studentId');

    if (!studentId) {
      throw new Error('Student ID not found in session storage');
    }

    const body = {
      documentName: documentName,
      documentData: base64,
      studentId: Number(studentId)
    };

    return this.http.post(
      `${this.documentUrl}/upload`,
      body,
      { responseType: 'text' }   // no <any> here
    );
  }

  // ✅ View Document
  viewDocument(documentName: string): Observable<string> {
    return this.http.get(
      `${this.documentUrl}/view/${documentName}`,
      { responseType: 'text' }
    );
  }
}