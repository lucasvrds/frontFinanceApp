import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GastosService, Gasto } from '../../Services/gastos-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gastos-manage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gastos-manage.html',
  styleUrls: ['./gastos-manage.css'],
})
export class GastosManageComponent implements OnInit {
  private api = inject(GastosService);
  private router = inject(Router);

  gastos: Gasto[] = [];
  gastosFiltrados: Gasto[] = [];

  categorias: string[] = [];
  categoriaFiltro = '';

  carregando = false;
  erro = '';

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando = true;
    this.api.listar().subscribe({
      next: (dados) => {
        this.gastos = dados || [];
        const cats = this.gastos
          .map(g => (g.categoria ?? '').toString().trim())
          .filter(c => c.length > 0);
        this.categorias = Array.from(new Set(cats));
        this.categorias.sort((a,b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }));

        this.gastosFiltrados = [...this.gastos];
        this.carregando = false;
      },
      error: (err) => {
        this.erro = err?.message ?? 'Erro ao carregar';
        this.carregando = false;
      },
    });
  }

  filtrar() {
    const filtro = (this.categoriaFiltro ?? '').toString().trim().toLowerCase();
    if (!filtro) {
      this.gastosFiltrados = [...this.gastos];
      return;
    }

    this.gastosFiltrados = this.gastos.filter(g => {
      const cat = (g.categoria ?? '').toString().trim().toLowerCase();
      return cat === filtro;
    });
  }

  excluir(id: string) {
    this.api.excluir(id).subscribe({
      next: () => this.carregar(),
      error: (err) => (this.erro = err?.message ?? 'Erro ao excluir'),
    });
  }

  alterar(id: string) {
    this.router.navigate(['/editar', id]);
  }
}
