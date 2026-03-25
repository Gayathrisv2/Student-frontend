import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from '../services/student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registrationSuccess = false;

  student = {
    first_Name: '',
    last_Name: '',
    email: '',
    mobile_Number: '',
    address_Line1: '',
    address_Line2: '',
    pincode: ''
  };

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  // ✅ REGISTER
  onRegister() {

  this.studentService.registerStudent(this.student)
    .subscribe({

      next: (response: any) => {

         console.log("Full API Response:", response);

        const studentId = response.id;   // ✅ Direct access

        if (studentId) {

          sessionStorage.setItem('studentId', studentId.toString());
          console.log("Stored value check:",
          sessionStorage.getItem('studentId'));

          
          console.log("Student ID stored in cache:", studentId);

        } else {
          console.error("Student ID not found in response");
        }
        this.registrationSuccess = true;

        // Reset form
        this.student = {
          first_Name: '',
          last_Name: '',
          email: '',
          mobile_Number: '',
          address_Line1: '',
          address_Line2: '',
          pincode: ''
        };

      },

      error: (err: any) => {
        console.error('Registration failed:', err);
      }

    });
}

  // ✅ Navigation Methods
  goToUpload() {
    this.router.navigate(['/upload']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToViewStudents() {
    this.router.navigate(['/view-students']);
  }

  // ✅ Download PDF
  downloadPdf() {
    this.studentService.downloadPdf().subscribe((blob: Blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'students.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  // ✅ Download Excel
  downloadExcel() {
    this.studentService.downloadExcel().subscribe((blob: Blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'students.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

}