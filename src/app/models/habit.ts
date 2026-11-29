
 // Define as duas categorias permitidas para os hábitos.
export type HabitCategory = 'water' | 'energy';

// Define quais informações cada hábito precisa possuir.
export interface Habit {
  id: number;                 // Identificador único do hábito.
  title: string;              // Nome ou descrição da atividade.
  category: HabitCategory;    // Categoria: água ou energia.
  saving: number;             // Quantidade estimada de economia.
  completed: boolean;         // Indica se o hábito foi concluído.
  createdAt: string;          // Data em que o hábito foi cadastrado.
  completedAt?: string | null; // Data de conclusão, quando existir.
}
