import { CanActivateFn, Router } from '@angular/router';
import { env } from "../environment"
import { inject } from '@angular/core';

export const passKeyGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  if (localStorage.getItem("key") == env.getSecretKey()) {
    return true;
  }
  router.navigate(["/home"])
  return false;
};
