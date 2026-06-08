import { Component, signal } from '@angular/core';
import {Router, RouterLink } from "@angular/router";
import { RegistrerService } from '../../../services/registrer-service';
import { RegistroInterface } from '../../../models/registro-interface';
import { form, maxLength, minLength, pattern, required, FormField } from '@angular/forms/signals';


@Component({
  selector: 'app-registro',
  imports: [RouterLink, FormField],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  //modelo para el registro
  //señales - Para un render mas rapido
  registerModel= signal<RegistroInterface>({
    nombre: '',
    username: '',
    password: ''
  })

  registerForm= form(this.registerModel, (schemaPatch)=>{
    required(schemaPatch.nombre,{message:'El nombre es requerido'});
    minLength(schemaPatch.nombre,2,{message:'El nombre debe tener al menos 2 caracteres'});
    maxLength(schemaPatch.nombre,100,{message:'El nombre debe tener menos de 1000 caracteres'});

    //USERNAME
    required(schemaPatch.username,{message:'El username es requerido'});
    minLength(schemaPatch.username,3,{message:'El username debe tener al menos 3 caracteres'});
    maxLength(schemaPatch.username,50,{message:'El username debe tener menos de 50 caracteres'});
    pattern(schemaPatch.username, /^[a-zA-Z0-9_]+$/, {message:'El username debe ser un correo electrónico válido'});

    //PASSWORD
    required(schemaPatch.password,{message:'La contraseña es requerida'});
    minLength(schemaPatch.password,8,{message:'La contraseña debe tener al menos 8 caracteres'});
    maxLength(schemaPatch.password,100,{message:'La contraseña debe tener menos de 100 caracteres'});
    pattern(schemaPatch.password, /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {message:'La contraseña debe contener al menos una letra y un número'})


  })


  constructor(private registroService:RegistrerService, private router:Router){

  }

  //probar el servivio 
  registro(){
    this.registroService.registrarse(this.registerModel())
    .subscribe({
      next:(respuesta)=>{
        alert('Usuario Registrado')
        //levarlo al login 
        this.router.navigate(['/login']);

        console.log(respuesta)

      },
      error:(err)=>{
        alert('Ocurrio un error:' + err.error.message)
         console.log(Error)

      },
    })
  }
}
