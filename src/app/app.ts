import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Consult } from './services/consult';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  correo = '';
  ruc = '';
  placa = '';

  contribuyente: any = null;
  antInfo: any = null;
  vehiculo: any = null;
  rubros: any[] = [];

  errorMsg = '';
  cargando = false;

  constructor(
    private consultService: Consult,
    private cdr: ChangeDetectorRef
  ) {}

  buscarContribuyente() {
    this.errorMsg = '';
    this.contribuyente = null;
    this.vehiculo = null;
    this.cargando = true;
    this.cdr.detectChanges();

    this.consultService.consultarContribuyente(this.ruc.trim()).subscribe({
      next: (res) => {
        this.contribuyente = res.contribuyente;
        this.antInfo = res.ant;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Error de conexión con el servidor (revisa CORS o el backend).';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  buscarVehiculo() {
    this.errorMsg = '';
    this.vehiculo = null;
    this.cargando = true;
    this.cdr.detectChanges();

    this.consultService.consultarVehiculo(this.placa.trim()).subscribe({
      next: (res) => {
        this.vehiculo = res.vehiculo;
        this.rubros = res.rubros || [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Error al consultar el vehículo.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  get totalPagar(): number {
    return this.rubros.reduce((acc, r) => acc + (Number(r.valorRubro) || 0), 0);
  }
}