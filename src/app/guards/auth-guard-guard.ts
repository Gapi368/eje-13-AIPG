import { CanActivateFn } from '@angular/router';

export const AuthGuard: CanActivateFn = (route, state) => {
  //permite el acceso a las rutas que se van a proteger 

  //por ddefault regresa true, permite 
  return true;
};
