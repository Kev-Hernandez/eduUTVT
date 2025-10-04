import { Component, computed, effect, inject, signal } from '@angular/core';
import { CourseService } from '../../core/course.service';
import { Course } from '../../core/course.model';
import { CourseListComponent } from '../../components/course-list/course-list.component';
import { CourseFormComponent } from '../../components/course-form/course-form.component';

@Component({
  selector: 'app-courses-page',
  standalone: true,
  imports: [CourseListComponent, CourseFormComponent], // Importa los componentes hijos
  templateUrl: './courses-page.component.html',
})
export class CoursesPageComponent {
  // --- Inyección de dependencias ---
  private courseService = inject(CourseService);

  // --- Signals para manejar el estado ---
  public courses = signal<Course[]>([]);
  public selectedCourse = signal<Course | undefined>(undefined);
  public showForm = signal(false);
  
  // --- Signal Calculada (Computed) ---
  public totalCourses = computed(() => this.courses().length);

  constructor() {
    // 1. Cargar los cursos al iniciar el componente
    this.courses.set(this.courseService.getCourses());

    // 2. Usar un effect para guardar automáticamente en localStorage cuando los cursos cambien
    effect(() => {
      this.courseService.saveCourses(this.courses());
      console.log('Cursos guardados en localStorage!');
    });
  }

  // --- Métodos para manejar eventos ---
  onAdd(): void {
    this.selectedCourse.set(undefined); // Limpia la selección
    this.showForm.set(true);
  }
  
  onEdit(course: Course): void {
    this.selectedCourse.set(course);
    this.showForm.set(true);
  }

  onRemove(id: string): void {
    this.courses.update(courses => courses.filter(c => c.id !== id));
  }

  onSave(course: Course): void {
    // Si el curso ya existe (edición), lo actualizamos. Si no, lo agregamos.
    const exists = this.courses().some(c => c.id === course.id);
    if (exists) {
      this.courses.update(courses =>
        courses.map(c => (c.id === course.id ? course : c))
      );
    } else {
      this.courses.update(courses => [...courses, course]);
    }
    this.showForm.set(false);
  }
  
  onCancel(): void {
    this.showForm.set(false);
  }
}