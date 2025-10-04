import { Injectable } from '@angular/core';
import { Course } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private readonly storageKey = 'courses';

  // Obtiene los cursos desde localStorage
  getCourses(): Course[] {
    const coursesJson = localStorage.getItem(this.storageKey);
    return coursesJson ? JSON.parse(coursesJson) : [];
  }

  // Guarda la lista completa de cursos en localStorage
  saveCourses(courses: Course[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(courses));
  }
}