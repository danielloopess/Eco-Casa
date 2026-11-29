
import { Component } from '@angular/core';

@Component({
  selector: 'app-tips',
  standalone: true,
  imports: [],
  templateUrl: './tips.html',
  styleUrl: './tips.css'
})
export class Tips {

  // Lista de dicas sustentáveis que serão apresentadas ao usuário.
  // Cada objeto possui um ícone, categoria, título e descrição.
  tips = [
    {
      icon: '🚿',
      category: 'ECONOMIA DE ÁGUA',
      title: 'Reduza o tempo do banho',
      description: 'Diminuir alguns minutos do banho pode ajudar a economizar muitos litros de água.',
      saving: 'Economize água diariamente',
      color: 'water'
    },
    {
      icon: '💡',
      category: 'ECONOMIA DE ENERGIA',
      title: 'Apague as luzes',
      description: 'Desligue as lâmpadas ao sair de ambientes que não estão sendo utilizados.',
      saving: 'Evite consumo desnecessário',
      color: 'energy'
    },
    {
      icon: '🚰',
      category: 'ECONOMIA DE ÁGUA',
      title: 'Feche a torneira',
      description: 'Evite deixar a torneira aberta enquanto escova os dentes ou ensaboa a louça.',
      saving: 'Reduza o desperdício',
      color: 'water'
    },
    {
      icon: '🔌',
      category: 'ECONOMIA DE ENERGIA',
      title: 'Retire aparelhos da tomada',
      description: 'Desconecte aparelhos que não precisam permanecer ligados em modo de espera.',
      saving: 'Reduza o consumo em standby',
      color: 'energy'
    },
    {
      icon: '🧺',
      category: 'ECONOMIA DE ÁGUA',
      title: 'Utilize a máquina cheia',
      description: 'Acumule roupas para utilizar a capacidade adequada da máquina de lavar.',
      saving: 'Otimize o uso de água',
      color: 'water'
    },
    {
      icon: '☀️',
      category: 'ECONOMIA DE ENERGIA',
      title: 'Aproveite a luz natural',
      description: 'Abra as cortinas durante o dia para reduzir a necessidade de iluminação artificial.',
      saving: 'Aproveite a iluminação solar',
      color: 'energy'
    }
  ];

  // Escolhe uma dica automaticamente com base no dia atual.
  get dailyTip() {
    // Transforma o tempo atual em dias desde 01/01/1970.
    const day = Math.floor(
      Date.now() / (1000 * 60 * 60 * 24)
    );

    // Usa o resto da divisão para escolher uma dica da lista.
    // Quando chega ao final, a seleção volta para a primeira dica.
    return this.tips[day % this.tips.length];
  }
}
