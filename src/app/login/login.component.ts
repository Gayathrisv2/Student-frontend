import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder, 
    private authService:AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
  username: ['', Validators.required],
  password: ['', Validators.required]
});

  }

  get f() {
    return this.loginForm.controls;
  }
loginSuccess = false;
  onLogin() {
  console.log('LOGIN BUTTON CLICKED');
  this.submitted = true;

  if (this.loginForm.invalid) {
    return;
  }

  const loginData = this.loginForm.value;
  console.log('SENDING TO BACKEND:', loginData);

  this.authService.login(this.loginForm.value).subscribe({
    next: () => {
      this.loginSuccess = true;
    },
    error: () => {
      alert('Invalid username or password');
    }
  });
}

goToRegister() {
  this.router.navigate(['/register']);
}
}

