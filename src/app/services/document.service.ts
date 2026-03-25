import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private baseUrl = 'http://localhost:8081/document';

  constructor(private http: HttpClient) { }

  getDocumentsByStudentId(studentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/student/${studentId}`);
  }

  getAllDocuments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/viewall`);
  }
  
  uploadDocument(fileData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/upload`, fileData);
  }
}