import { Routes } from '@angular/router';
import { HomePage } from './Routes/home-page/home-page';
import { NotFound } from './Default/not-found/not-found';
import { passKeyGuard } from './Guard/pass-key-guard';

export const routes: Routes = [
    {
        path:"home",
        component: HomePage
    },
    {
        path:"store",
        loadComponent: () => import('./Routes/store-sim/store-sim').then(m => m.StoreSim),
        canActivate: [passKeyGuard]
    },
    {
        path:"wiki",
        loadComponent: () => import('./Routes/wiki-page/wiki-page').then(m => m.WikiPage),
        canActivate: [passKeyGuard]
    },
    {
        path:"survey",
        loadComponent: () => import ('./Routes/form/form').then(m => m.Form),
        // canActivate: [passKeyGuard]
    },
    {
        path:"thankyou",
        loadComponent: () => import("./Routes/thank-page/thank-page").then(m => m.ThankPage)
    },
    {
        path:"404",
        component: NotFound
    },
    {
        path: '',
        redirectTo:"/home",
        pathMatch:'full'
    },
    {
        path:'**',
        redirectTo: "404",
        pathMatch:"full"
    }
];
