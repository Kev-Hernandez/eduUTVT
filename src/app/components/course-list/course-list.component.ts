import { Component, input, output } from '@angular/core';
import { Course } from '../../core/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [],
  templateUrl: './course-list.component.html',
})
export class CourseListComponent {
  courses = input.required<Course[]>();
  edit = output<Course>();
  remove = output<string>(); // Emitimos solo el ID para eliminar
}