import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Gasto {
  _id?: string;
  descricao: string;
  valor: number;
  categoria: string;
  data: string | Date;
}

@Injectable({
  providedIn: 'root',
})
export class GastosService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/gastos';

  listar(): Observable<Gasto[]> {
    return this.http.get<Gasto[]>(this.base);
  }

  buscarPorId(id: string): Observable<Gasto> {
    return this.http.get<Gasto>(`${this.base}/${id}`);
  }

  criar(gasto: Gasto): Observable<Gasto> {
    return this.http.post<Gasto>(this.base, gasto);
  }

  atualizar(id: string, gasto: Gasto): Observable<Gasto> {
    return this.http.put<Gasto>(`${this.base}/${id}`, gasto);
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  listarCategorias(): Observable<string[]> {
    return this.http.get<Gasto[]>(this.base).pipe(
      map(gastos => {
        const categorias = gastos.map(g => g.categoria);
        return Array.from(new Set(categorias)); 
      })
    );
  }
}
