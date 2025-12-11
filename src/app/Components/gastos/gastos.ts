import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GastosService } from '../../Services/gastos-service';

@Component({
  selector: 'app-gastos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gastos.html',
  styleUrls: ['./gastos.css']
})
export class GastosComponent {
  private api = inject(GastosService);

  descricao = '';
  valor: number = 0;
  data = '';

  categorias: string[] = [];
  categoriaSelecionada = '';
  criandoNovaCategoria = false;
  novaCategoria = '';

  salvando = false;
  sucesso = false;
  erro = '';

  constructor() {
    this.categorias = ['Alimentação', 'Transporte', 'Saúde', 'Lazer'];
  }

  aoTrocarCategoria() {
    this.criandoNovaCategoria = this.categoriaSelecionada === 'nova';
    if (!this.criandoNovaCategoria) {
      this.novaCategoria = '';
    }
  }

  salvar() {
    this.salvando = true;

    const categoriaFinal =
      this.criandoNovaCategoria ? this.novaCategoria : this.categoriaSelecionada;

    const gasto = {
      descricao: this.descricao,
      valor: Number(this.valor),
      categoria: categoriaFinal,
      data: new Date(this.data)
    };

    this.api.criar(gasto).subscribe({
      next: () => {
        this.sucesso = true;
        this.salvando = false;

        if (this.criandoNovaCategoria && this.novaCategoria) {
          if (!this.categorias.includes(this.novaCategoria)) {
            this.categorias.push(this.novaCategoria);
            this.categorias.sort((a, b) =>
              a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
            );
          }
        }

        this.descricao = '';
        this.valor = 0;
        this.categoriaSelecionada = '';
        this.novaCategoria = '';
        this.data = '';
        this.criandoNovaCategoria = false;
      },
      error: (err) => {
        this.erro = err?.message ?? 'Erro ao salvar';
        this.salvando = false;
      }
    });
  }
}
