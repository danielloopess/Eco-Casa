
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { HabitCategory } from '../../models/habit';
import { HabitService } from '../../services/habit';
import { HabitCard } from '../../components/habit-card/habit-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, HabitCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  // Essas propriedades armazenam os valores preenchidos pelo usuário no formulário.
  title = '';
  category: HabitCategory = 'water';
  saving: number | null = null;

  // Guardamos os valores das metas semanais de água e energia.
  goalInput = 100;
  energyGoalInput = 100;

  // Essas propriedades controlam as mensagens exibidas após o cadastro de hábitos.
  message = '';
  messageType: 'success' | 'error' = 'success';

  // Ao abrir o Dashboard, recuperamos as metas que já estavam salvas no Service.
  // Assim, os valores definidos anteriormente continuam aparecendo nos campos.
  constructor(private habitService: HabitService) {
    this.goalInput = this.habitService.weeklyGoal();
    this.energyGoalInput = this.habitService.weeklyEnergyGoal();
  }

  // Recuperamos a lista de hábitos armazenada no Service para exibi-la na tela.
  get habits() {
    return this.habitService.habits;
  }

  // Disponibilizamos a meta de água para o HTML.
  get weeklyGoal() {
    return this.habitService.weeklyGoal;
  }

  // Disponibilizamos a meta de energia para o HTML.
  get weeklyEnergyGoal() {
    return this.habitService.weeklyEnergyGoal;
  }

  // Validamos os campos e enviamos as informações do formulário para o Service.
  addHabit(): void {
    if (!this.title.trim()) {
      this.message = 'Digite o nome do hábito.';
      this.messageType = 'error';
      return;
    }

    // Impedimos o cadastro quando a economia não foi preenchida ou possui valor inválido.
    if (
      this.saving === null ||
      !Number.isFinite(this.saving) ||
      this.saving <= 0
    ) {
      this.message = 'Informe uma economia válida.';
      this.messageType = 'error';
      return;
    }

    // Chamamos o Service para criar e armazenar o novo hábito.
    this.habitService.addHabit(
      this.title.trim(),
      this.category,
      this.saving
    );

    // Exibimos uma mensagem de confirmação e limpamos os campos do formulário.
    this.message = 'Hábito cadastrado com sucesso!';
    this.messageType = 'success';

    this.title = '';
    this.category = 'water';
    this.saving = null;
  }

  // Enviamos ao Service o ID do hábito para alterar seu estado de conclusão.
  toggleHabit(id: number): void {
    this.habitService.toggleHabit(id);
  }

  // Enviamos ao Service o ID do hábito que o usuário deseja remover.
  removeHabit(id: number): void {
    this.habitService.removeHabit(id);
  }

  // Verificamos se a meta de água é válida antes de solicitar seu salvamento.
  saveGoal(): void {
    if (this.goalInput <= 0) return;

    this.habitService.saveWeeklyGoal(this.goalInput);
  }

  // Salvamos a meta de energia de forma independente da meta de água.
  saveEnergyGoal(): void {
    if (this.energyGoalInput <= 0) return;

    this.habitService.saveWeeklyEnergyGoal(
      this.energyGoalInput
    );
  }

  // Contamos quantos hábitos estão marcados como concluídos.
  get completedCount(): number {
    return this.habits().filter(h => h.completed).length;
  }

  // Somamos a economia de água de todos os hábitos já concluídos.
  get waterSaved(): number {
    return this.habits()
      .filter(h => h.category === 'water' && h.completed)
      .reduce((total, h) => total + h.saving, 0);
  }

  // Somamos a economia de energia de todos os hábitos já concluídos.
  get energySaved(): number {
    return this.habits()
      .filter(h => h.category === 'energy' && h.completed)
      .reduce((total, h) => total + h.saving, 0);
  }

  // Calculamos a porcentagem geral de hábitos concluídos.
  get progress(): number {
    const total = this.habits().length;

    // Evitamos divisão por zero quando ainda não existem hábitos cadastrados.
    if (total === 0) return 0;

    return Math.round((this.completedCount / total) * 100);
  }

  // Calculamos a economia de água considerando somente os últimos sete dias.
  get weeklyWaterSaved(): number {
    const now = new Date();

    // Definimos a data limite para considerar apenas as conclusões recentes.
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);

    return this.habits()
      .filter(habit => {
        // Ignoramos hábitos pendentes, de energia ou sem data de conclusão.
        if (
          !habit.completed ||
          habit.category !== 'water' ||
          !habit.completedAt
        ) {
          return false;
        }

        const completedDate = new Date(habit.completedAt);

        // Mantemos somente as conclusões realizadas dentro dos últimos sete dias.
        return completedDate >= sevenDaysAgo &&
          completedDate <= now;
      })
      // Somamos a economia dos hábitos que passaram pelos filtros.
      .reduce((total, habit) => total + habit.saving, 0);
  }

  // Comparamos a economia de água dos últimos sete dias com a meta definida.
  get goalProgress(): number {
    const goal = this.weeklyGoal();

    if (goal <= 0) return 0;

    // Limitamos o resultado a 100% para a barra não ultrapassar seu tamanho.
    return Math.min(
      100,
      Math.round((this.weeklyWaterSaved / goal) * 100)
    );
  }

  // Aplicamos o mesmo cálculo para descobrir a economia semanal de energia.
  get weeklyEnergySaved(): number {
    const now = new Date();

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);

    return this.habits()
      .filter(habit => {
        if (
          !habit.completed ||
          habit.category !== 'energy' ||
          !habit.completedAt
        ) {
          return false;
        }

        const completedDate = new Date(habit.completedAt);

        return completedDate >= sevenDaysAgo &&
          completedDate <= now;
      })
      .reduce((total, habit) => total + habit.saving, 0);
  }

  // Calculamos quanto da meta semanal de energia já foi alcançado.
  get energyGoalProgress(): number {
    const goal = this.weeklyEnergyGoal();

    if (goal <= 0) return 0;

    return Math.min(
      100,
      Math.round((this.weeklyEnergySaved / goal) * 100)
    );
  }

  // Retornamos a quantidade total de hábitos cadastrados.
  get totalHabits(): number {
    return this.habits().length;
  }

  // Calculamos a porcentagem de hábitos de água que foram concluídos.
  get waterPercentage(): number {
    const total = this.habits()
      .filter(h => h.category === 'water')
      .length;

    if (total === 0) return 0;

    const completed = this.habits()
      .filter(h => h.category === 'water' && h.completed)
      .length;

    return Math.round((completed / total) * 100);
  }

  // Calculamos a porcentagem de hábitos de energia que foram concluídos.
  get energyPercentage(): number {
    const total = this.habits()
      .filter(h => h.category === 'energy')
      .length;

    if (total === 0) return 0;

    const completed = this.habits()
      .filter(h => h.category === 'energy' && h.completed)
      .length;

    return Math.round((completed / total) * 100);
  }
}
