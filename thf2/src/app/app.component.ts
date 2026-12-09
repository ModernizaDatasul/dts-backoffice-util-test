import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PoI18nService } from '@po-ui/ng-components';
import { Router } from '@angular/router';
import { BreadcrumbControlService } from 'dts-backoffice-util';
import { TranslateService } from 'dts-backoffice-util';
import packageInfo from '../../package.json';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
    menus = [
        { label: 'Home', shortLabel: 'Home', link: '/', icon: 'an an-house' },
        {
            label: 'Cliente', shortLabel: 'Cliente', subItems: [
                { label: 'Cadastro de Cliente (Estático)', action: this.goTo.bind(this, '/customerMaint') },
                { label: 'Cadastro de Cliente (Dinâmico)', action: this.goTo.bind(this, '/custMaintDynamic') },
                { label: 'Pedidos do Cliente', action: this.goTo.bind(this, '/customerDash') },
            ]
        },
        {
            label: 'Heróis', shortLabel: 'Heróis', subItems: [
                { label: 'Teste de Heróis', action: this.goTo.bind(this, '/heroesMaint') },
                { label: 'Consulta Heróis', action: this.goTo.bind(this, '/heroesView') },
            ]
        },
        { label: 'Teste', action: this.goTo.bind(this, '/teste') },
        { label: 'Config Theme', action: this.goTo.bind(this, '/configTheme') },
        //{ label: 'Link Externo', action: this.goTo.bind(this, '/externalLink') }
    ];

    constructor(
        private poI18nService: PoI18nService,
        private router: Router,
        private breadcrumbControlService: BreadcrumbControlService) {
        this.displayVersions();
        poI18nService.setLanguage(
            TranslateService.getCurrentLanguage()
        );
    }

    displayVersions(): void {
        console.log('App:', packageInfo.name);
        console.log('Git Info:', packageInfo.git);
        console.log('Versão do App:', packageInfo.version);
        console.log('Dependencias:');
        for (const [key, value] of Object.entries(packageInfo.dependencies)) {
            console.log(' - ', key, ':', value);
        }
    }

    public goTo(url: string) {
        // Reinicia o BreadCrumb
        this.breadcrumbControlService.newBreadcrumb();

        this.router.navigate([url]);
    }
}
