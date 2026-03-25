import { Component, OnInit } from '@angular/core';
import { DocumentService } from '../services/document.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-document-view',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './document-view.component.html',
  styleUrls: ['./document-view.component.css']
})
export class DocumentViewComponent implements OnInit {

  documents: any[] = [];
  studentId!: number;

  constructor(
    private documentService: DocumentService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    // ✅ Get studentId dynamically from URL
    this.route.paramMap.subscribe(params => {
      this.studentId = Number(params.get('id'));
      console.log("Student ID:", this.studentId);

      this.loadDocuments();
    });
  }

  loadDocuments() {
    this.documentService.getDocumentsByStudentId(this.studentId)
      .subscribe({
        next: (data) => {
          console.log("API Response:", data);  // ✅ confirm integration
          this.documents = data;
        },
        error: (err) => {
          console.error('Error fetching documents', err);
        }
      });
  }

  getImage(documentData: string): string {
    return `data:image/jpeg;base64,${documentData}`;
  }
}