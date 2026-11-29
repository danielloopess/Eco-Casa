
import { Component, input, output } from '@angular/core';
import { Habit } from '../../models/habit';

@Component({
  selector: 'app-habit-card',
  standalone: true,
  imports: [],
  templateUrl: './habit-card.html',
  styleUrl: './habit-card.css'
})
export class HabitCard {

  // Recebemos do Dashboard as informações do hábito que será exibido no cartão.
  // O input.required indica que esse dado é obrigatório para o componente funcionar.
  habit = input.required<Habit>();

  // Criamos dois eventos para avisar ao Dashboard quando o usuário realizar uma ação.
  // O complete envia o ID do hábito que foi concluído ou teve sua conclusão desfeita.
  // O remove envia o ID do hábito que o usuário deseja excluir.
  complete = output<number>();
  remove = output<number>();

  // Quando o botão de concluir é clicado, enviamos o ID do hábito ao Dashboard.
  onComplete(): void {
    this.complete.emit(this.habit().id);
  }

  // Quando o botão de remover é clicado, enviamos o ID para o Dashboard.
  // Assim, o componente principal pode solicitar ao Service a exclusão do hábito.
  onRemove(): void {
    this.remove.emit(this.habit().id);
  }
}
