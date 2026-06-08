import { Component, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { form, maxLength, minLength, pattern, required, FormField } from '@angular/forms/signals';
import { LoginInterface } from '../../../models/loginInterface';
import { LoginService } from '../../../services/login-service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginModel= signal<LoginInterface>({
    username:'',
    password:''

  })

  loginForm= form(this.loginModel, (schemaPatch)=>{
    required(schemaPatch.username,{message:'El username es requerido'});
    required(schemaPatch.password,{message:'La contraseña es requerida'});
  })

  constructor(private loginService:LoginService, private router:Router){

  }

  login(){
    this.loginService.login(this.loginModel()).subscribe({
      next:(response)=> {
        console.log(response.user.role)
        this.loginService.guardarToken(response.acces_token, response.user.role)
        this.router.navigate(['/layout/dash']);

      },
      error:(err)=>{
        alert('Usuario y/o clave incorrecta')
      }

    })

  }

}
