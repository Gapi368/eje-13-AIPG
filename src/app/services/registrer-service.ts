import { Injectable } from '@angular/core';
import { RegistroInterface } from '../models/registro-interface';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class RegistrerService {
  urlBase= 'https://examen-ii-aipg-1.onrender.com/';

  constructor(private httpClient: HttpClient) {

  }

  registrarse(usuario:RegistroInterface ):Observable<any>{
    //netodo para registrse
    return this.httpClient.post(this.urlBase + 'auth/register', usuario, {timeout: 5000});
  }

  finall(){

  }
}
