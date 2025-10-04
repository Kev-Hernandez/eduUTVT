// Define los niveles como un tipo para evitar errores
export type Level = 'Básico' | 'Intermedio' | 'Avanzado';

export interface Course {
  id: string; // Usaremos un string para el ID
  name: string;
  duration: number;
  level: Level;
  cuatrimestre: number;
}