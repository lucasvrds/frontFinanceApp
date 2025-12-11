import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { GastosService, Gasto } from '../../Services/gastos-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gastos-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gastos-edit.html',
  styleUrls: ['./gastos-edit.css']
})
export class GastosEditComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(GastosService);

  gasto: Gasto = {
    _id: '',
    descricao: '',
    valor: 0,
    categoria: '',
    data: ''
  };

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.api.buscarPorId(id).subscribe(g => {
      this.gasto = {
        ...g,
        data: new Date(g.data).toISOString().substring(0, 10)
      };
    });
  }

  salvar() {
    this.api.atualizar(this.gasto._id!, {
      ...this.gasto,
      valor: Number(this.gasto.valor),
      data: new Date(this.gasto.data)
    }).subscribe(() => {
      this.router.navigate(['/gerenciador']);
    });
  }

  cancelar() {
    this.router.navigate(['/gerenciador']);
  }
}
