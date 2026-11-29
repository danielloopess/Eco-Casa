
import { Component } from '@angular/core';
import { HabitService } from '../../services/habit';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {

  // Recebemos o Service para acessar os hábitos cadastrados na aplicação.
  constructor(public habitService: HabitService) {}

  // Disponibiliza a lista de hábitos para os cálculos do relatório.
  get habits() {
    return this.habitService.habits;
  }

  // Conta quantos hábitos já foram marcados como concluídos.
  get completedCount(): number {
    return this.habits().filter(h => h.completed).length;
  }

  // Conta os hábitos que ainda estão pendentes.
  get pendingCount(): number {
    return this.habits().filter(h => !h.completed).length;
  }

  // Retorna a quantidade total de hábitos cadastrados.
  get totalCount(): number {
    return this.habits().length;
  }

  // Soma a economia de água considerando somente os hábitos concluídos.
  get waterSaved(): number {
    return this.habits()
      .filter(h => h.completed && h.category === 'water')
      .reduce((total, h) => total + h.saving, 0);
  }

  // Faz o mesmo cálculo, mas considera apenas os hábitos de energia.
  get energySaved(): number {
    return this.habits()
      .filter(h => h.completed && h.category === 'energy')
      .reduce((total, h) => total + h.saving, 0);
  }

  // Calcula o percentual geral de conclusão dos hábitos.
  get progress(): number {
    // Evita divisão por zero quando ainda não existem hábitos.
    if (this.totalCount === 0) return 0;

    return Math.round(
      (this.completedCount / this.totalCount) * 100
    );
  }

  // Conta quantos hábitos pertencem à categoria de água.
  get waterHabitCount(): number {
    return this.habits().filter(h => h.category === 'water').length;
  }

  // Conta quantos hábitos pertencem à categoria de energia.
  get energyHabitCount(): number {
    return this.habits().filter(h => h.category === 'energy').length;
  }

  // Calcula a porcentagem de hábitos de água que foram concluídos.
  get waterPercentage(): number {
    if (this.waterHabitCount === 0) return 0;

    const completed = this.habits().filter(
      h => h.category === 'water' && h.completed
    ).length;

    return Math.round((completed / this.waterHabitCount) * 100);
  }

  // Calcula a porcentagem de conclusão dos hábitos de energia.
  get energyPercentage(): number {
    if (this.energyHabitCount === 0) return 0;

    const completed = this.habits().filter(
      h => h.category === 'energy' && h.completed
    ).length;

    return Math.round((completed / this.energyHabitCount) * 100);
  }
}
