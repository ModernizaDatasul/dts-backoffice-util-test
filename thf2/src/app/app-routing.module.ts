import { NgModule } from '@angular/core';
import { ActivatedRouteSnapshot, RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';

const routes: Routes = [
    {
        path: 'customerMaint',
        loadChildren: () => import('./customer-maint/customer-maint.module').then(m => m.CustomerMaintModule)
    },
    {
        path: 'customerDash',
        loadChildren: () => import('./customer-dash/customer-dash.module').then(m => m.CustomerDashModule)
    },
    {
        path: 'heroesMaint',
        loadChildren: () => import('./heroes-maint/heroes-maint.module').then(m => m.HeroesMaintModule)
    },
    {
        path: 'heroesView',
        loadChildren: () => import('./heroes-view/heroes-view.module').then(m => m.HeroesViewModule)
    },
    {
        path: 'custMaintDynamic',
        loadChildren: () => import('./cust-maint-dynamic/cust-maint-dynamic.module').then(m => m.CustMaintDynamicModule)
    },
    {
        path: 'teste',
        loadChildren: () => import('./teste/teste.module').then(m => m.TesteModule)
    },
    {
        path: 'configTheme',
        loadChildren: () => import('./config-theme/config-theme.module').then(m => m.ConfigThemeModule)
    },
    {
        path: 'externalLink',
        component: AppComponent,
        resolve: {
            url: 'externalUrlRedirectResolver'
        },
        data: {
            externalUrl: 'http://www.google.com'
        }
    }

];

@NgModule({
    providers: [
        {
            provide: 'externalUrlRedirectResolver',
            useValue: (route: ActivatedRouteSnapshot) => {
                window.location.href = (route.data as object)['externalUrl'];
            }
        }
    ],
    imports: [RouterModule.forRoot(routes, { useHash: true })],
    exports: [RouterModule]
})

export class AppRoutingModule { }
