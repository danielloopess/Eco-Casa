
import { Injectable, signal } from '@angular/core';
import { Habit } from '../models/habit';

@Injectable({
  providedIn: 'root'
})
export class HabitService {

  // Essas chaves identificam onde ficam guardados os dados do EcoCasa no navegador.
  private readonly STORAGE_KEY = 'ecocasa-habits';
  private readonly GOAL_KEY = 'ecocasa-weekly-goal';
  private readonly ENERGY_GOAL_KEY = 'ecocasa-weekly-energy-goal';

  // Quando o sistema abre, buscamos os hábitos que já foram salvos anteriormente.
  // O JSON.parse transforma os dados que estavam em texto novamente em uma lista.
  // Se ainda não houver dados salvos, começamos com uma lista vazia.
  private loadHabits(): Habit[] {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  // Recuperamos a meta salva no navegador para que o usuário não precise cadastrá-la novamente.
  // Caso não exista uma meta válida, utilizamos 100 como valor inicial.
  private loadGoal(key: string): number {
    const saved = localStorage.getItem(key);

    if (!saved) return 100;

    const value = Number(saved);

    return Number.isFinite(value) && value > 0 ? value : 100;
  }

  // Os Signals permitem atualizar a lista e refletir as mudanças automaticamente nas telas.
  readonly habits = signal<Habit[]>(this.loadHabits());

  // Carregamos separadamente as metas de água e energia.
  readonly weeklyGoal = signal<number>(
    this.loadGoal(this.GOAL_KEY)
  );

  readonly weeklyEnergyGoal = signal<number>(
    this.loadGoal(this.ENERGY_GOAL_KEY)
  );

  // Aqui transformamos a lista de hábitos em JSON e guardamos no localStorage.
  // Assim, os dados continuam disponíveis mesmo depois de atualizar ou fechar o navegador.
  private saveHabits(): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(this.habits())
    );
  }

  // Criamos um novo hábito com suas informações e adicionamos à lista existente.
  // Depois da alteração, salvamos a lista atualizada no navegador.
  addHabit(
    title: string,
    category: 'water' | 'energy',
    saving: number
  ): void {
    const newHabit: Habit = {
      id: Date.now(),
      title,
      category,
      saving,
      completed: false,
      createdAt: new Date().toISOString()
    };

    this.habits.update(current => [...current, newHabit]);
    this.saveHabits();
  }

  // Quando o usuário conclui ou desfaz um hábito, atualizamos seu status.
  // Também registramos a data da conclusão para calcular a economia dos últimos sete dias.
  toggleHabit(id: number): void {
    this.habits.update(current =>
      current.map(habit => {
        if (habit.id !== id) return habit;

        const completed = !habit.completed;

        return {
          ...habit,
          completed,
          completedAt: completed
            ? new Date().toISOString()
            : null
        };
      })
    );

    this.saveHabits();
  }

  // Removemos da lista o hábito que possui o ID informado e salvamos a alteração.
  removeHabit(id: number): void {
    this.habits.update(current =>
      current.filter(habit => habit.id !== id)
    );

    this.saveHabits();
  }

  // Salvamos a meta de água separadamente para manter sua configuração.
  saveWeeklyGoal(value: number): void {
    if (value <= 0 || !Number.isFinite(value)) return;

    this.weeklyGoal.set(value);

    localStorage.setItem(
      this.GOAL_KEY,
      String(value)
    );
  }

  // Fazemos o mesmo processo para a meta de energia, usando outra chave.
  saveWeeklyEnergyGoal(value: number): void {
    if (value <= 0 || !Number.isFinite(value)) return;

    this.weeklyEnergyGoal.set(value);

    localStorage.setItem(
      this.ENERGY_GOAL_KEY,
      String(value)
    );
  }
}
