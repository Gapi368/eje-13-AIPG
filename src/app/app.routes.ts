import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Registro } from './components/auth/registro/registro';
import { Forgot } from './components/auth/forgot/forgot';
import { Notfound } from './components/pages/notfound/notfound';
import { Layout } from './components/auth/layout/layout';
import { Dash } from './components/auth/pages/dash/dash';
import { Kardex } from './components/auth/pages/kardex/kardex';
import { Materias } from './components/auth/pages/materias/materias';
import { Profesores } from './components/auth/pages/profesores/profesores';
import { AuthGuard } from './guards/auth-guard-guard';

//arreglo de rutas
export const routes: Routes = [
    {
        path: 'layout',
        canActivate:[AuthGuard],
        component: Layout,
        children: [
            {
                path: '',
                redirectTo: '/layout/dash',
                pathMatch:'full'
            },
            //https://localhost:2400/layout/dash
            {
                path: 'dash',
                component: Dash

            },
            {
                path: 'kardex',
                component: Kardex

            },
            {
                path: 'materias',
                component: Materias


            },
            {
                path: 'profesores',
                component: Profesores
            }
        ]

    },
    {
        //https://localhost:4200/login
        path: 'login',
        component: Login

    },
    {
        //https://localhost:4200/registro
        path: 'registro',
        component: Registro
    },
    {
        path: 'Recuperar',
        component: Forgot
    },
    {
        path: '**',
        component: Notfound
    }
];
