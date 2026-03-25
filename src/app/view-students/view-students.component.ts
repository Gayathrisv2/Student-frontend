import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../services/student.service';
import { Router } from '@angular/router';
import { DocumentService } from '../services/document.service';

@Component({
  selector: 'app-view-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-students.component.html',
  styleUrls: ['./view-students.component.css']
})
export class ViewStudentsComponent implements OnInit {

  students: any[] = [];

  showDropdown: boolean = false;
  
  constructor(
    private studentService: StudentService,
    private router: Router,
    private documentService: DocumentService) {}

  ngOnInit() {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  downloadPdf() {
    this.studentService.downloadPdf().subscribe(blob => {
      this.downloadFile(blob, 'students.pdf');
    });
  }

  downloadExcel() {
    this.studentService.downloadExcel().subscribe(blob => {
      this.downloadFile(blob, 'students.xlsx');
    });
  }

  private downloadFile(blob: Blob, fileName: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  viewDocuments(studentId: number) {
  this.router.navigate(['/documents', studentId]);
}
onFileSelected(event: any, studentId: number) {

  const file: File = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {

    const base64String = (reader.result as string).split(',')[1];

    const payload = {
      documentName: file.name,
      documentData: base64String,
      studentId: studentId
    };

    this.documentService.uploadDocument(payload).subscribe({
      next: () => {
        alert("Document uploaded successfully!");

        // ✅ update button dynamically after upload
        const student = this.students.find(s => s.id === studentId);
        if (student) {
          student.hasDocument = true;
        }

      },
      error: (err) => {
        console.error(err);
        alert("Upload failed!");
      }
    });

  };

  reader.readAsDataURL(file);
}
}

