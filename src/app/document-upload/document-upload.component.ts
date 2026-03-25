import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.css']
})
export class DocumentUploadComponent {

  selectedFile!: File;
  uploadSuccess = false;
  imageSrc!: string;
  base64File: string = '';

  constructor(private studentService: StudentService) {}

  // FILE SELECT
  onFileSelected(event: any) {

    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      this.base64File = result.split(',')[1];
    };
    reader.readAsDataURL(file);
  }

  // UPLOAD
  uploadDocument() {

    if (!this.selectedFile || !this.base64File) {
      alert('Please select a file first');
      return;
    }

    this.studentService.uploadDocument(
      this.selectedFile.name,
      this.base64File
    ).subscribe({

      next: (response) => {
        console.log(response);
        this.uploadSuccess = true;
        alert('Document uploaded successfully');
      },

      error: (err) => {
        console.error(err);
        alert('Upload failed');
      }

    });
  }

  // VIEW IMAGE (Now using service)
  viewDocument() {

    this.studentService
      .viewDocument(this.selectedFile.name)
      .subscribe((base64) => {
        this.imageSrc = 'data:image/jpeg;base64,' + base64;
      });
  }
}