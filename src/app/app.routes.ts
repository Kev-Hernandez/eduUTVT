import { Routes } from '@angular/router';
import { CoursesPageComponent } from './pages/courses-page/courses-page.component';

export const routes: Routes = [
  // Redirige la ruta vacía a /courses
  { path: '', redirectTo: 'courses', pathMatch: 'full' }, 
  // Carga el componente principal en la ruta /courses
  { path: 'courses', component: CoursesPageComponent } 
];