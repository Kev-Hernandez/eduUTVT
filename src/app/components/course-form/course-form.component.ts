import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Course, Level } from '../../core/course.model';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [ReactiveFormsModule], // Importante para formularios reactivos
  templateUrl: './course-form.component.html',
})
export class CourseFormComponent {
  // --- Entradas y Salidas ---
  courseToEdit = input<Course | undefined>();
  save = output<Course>();
  cancel = output<void>();

  // --- Inyección de dependencias ---
  private fb = inject(FormBuilder);

  // --- Propiedades ---
  public levels: Level[] = ['Básico', 'Intermedio', 'Avanzado'];
  public courseForm = this.fb.group({
    id: [''],
    name: ['', Validators.required],
    duration: [0, [Validators.required, Validators.min(1)]],
    level: ['Básico' as Level, Validators.required],
    cuatrimestre: [1, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    // Usamos un effect para reaccionar a los cambios en el input
    effect(() => {
      if (this.courseToEdit()) {
        this.courseForm.patchValue(this.courseToEdit()!);
      } else {
        this.courseForm.reset({ level: 'Básico', cuatrimestre: 1 });
      }
    });
  }

  onSubmit(): void {
  if (this.courseForm.invalid) return;

  // Obtenemos todos los valores del formulario
  const formValues = this.courseForm.getRawValue();

  // Creamos el objeto final
  const courseData: Course = {
    ...formValues, // 1. Primero, incluimos todos los valores del formulario
    // 2. Después, asignamos el ID correcto, sobrescribiendo el que venía del formulario
    id: this.courseToEdit()?.id || Date.now().toString(),
  } as Course;

  this.save.emit(courseData);
  this.courseForm.reset();
}

  onCancel(): void {
    this.cancel.emit();
    this.courseForm.reset();
  }
}