import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Consult {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  consultarContribuyente(ruc: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/contribuyente/${ruc}`);
  }

  consultarVehiculo(placa: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/vehiculo/${placa}`);
  }
}