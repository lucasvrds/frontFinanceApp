import { Routes } from '@angular/router';
import { GastosComponent } from './Components/gastos/gastos';
import { GastosManageComponent } from './Components/gastos-manage/gastos-manage';
import { GastosEditComponent } from './Components/gastos-edit/gastos-edit';

export const routes: Routes = [
  { path: 'gastos', component: GastosComponent },
  { path: 'gerenciador', component: GastosManageComponent },
  { path: '', redirectTo: 'gastos', pathMatch: 'full' },
  { path: 'editar/:id',component: GastosEditComponent }
];
