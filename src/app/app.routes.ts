import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ViewStudentsComponent } from './view-students/view-students.component';
import { DocumentUploadComponent } from './document-upload/document-upload.component';
import {DocumentViewComponent} from './document-view/document-view.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
   { path: 'view-students', component: ViewStudentsComponent }, 
  { path: '', redirectTo: 'login', pathMatch: 'full' },
   { path: 'upload', component: DocumentUploadComponent },
   {path: 'documents/:id',component: DocumentViewComponent},
   {path: 'documents/:id',component: DocumentViewComponent}
];
