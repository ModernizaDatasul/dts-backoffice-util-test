import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PoDisclaimer, PoLookupFilteredItemsParams, PoLookupResponseApi } from '@po-ui/ng-components';
import { TotvsResponse } from 'dts-backoffice-util';
import { IHeroes } from '../model/heroes.model';

@Injectable()
export class HeroesService {

    private headers = { headers: { 'X-PO-Screen-Lock': 'true' } };

    private apiUrl = 'https://po-sample-api.fly.dev/v1/heroes';
    //private apiUrl = '/dts/datasul-rest/resources/prg/fin/v1/heroes';
    //private apiUrl = '/heroes';

    private expandables = [''];

    constructor(private http: HttpClient) { }

    query(filters: PoDisclaimer[], page = 1, pageSize = 20): Observable<TotvsResponse<IHeroes>> {
        let url = `${this.apiUrl}?pageSize=${pageSize}&page=${page}`;

        if (filters && filters.length > 0) {
            const urlParams = new Array<string>();

            filters.map(filter => {
                urlParams.push(`${filter.property}=${filter.value}`);
            });

            url = `${url}&${urlParams.join('&')}`;
        }

        return this.http.get<TotvsResponse<IHeroes>>(url);
    }

    getByLabel(label: string): Observable<IHeroes> {
        return this.http.get<IHeroes>(`${this.apiUrl}/${label}`);
    }

    getObjectByValue(id: string, filterParams: { loading?: boolean }): Observable<IHeroes> {
        id = btoa(id);

        if (filterParams && filterParams['loading']) {
            return this.http.get<IHeroes>(`${this.apiUrl}/${id}`, this.headers);
        } else {
            return this.http.get<IHeroes>(`${this.apiUrl}/${id}`);
        }
    }

    getFilteredItems(params: PoLookupFilteredItemsParams): Observable<PoLookupResponseApi> {
        let filters: PoDisclaimer[] = [];
        if (params.filter && params.filter.length > 0) {
            filters.push({ property: 'nickname', value: params.filter });
        }

        let page = params.page || 0;
        let pageSize = params.pageSize || 0;

        const url = this.getUrl(this.apiUrl, filters, [], page, pageSize);

        if (params.filterParams && params.filterParams.loading) {
            return this.http.get<PoLookupResponseApi>(url, this.headers);
        } else {
            return this.http.get<PoLookupResponseApi>(url);
        }
    }

    create(model: IHeroes): Observable<IHeroes> {
        return this.http.post<IHeroes>(`${this.apiUrl}`, model);
    }

    createOther(model: any): Observable<IHeroes> {
        return this.http.post<IHeroes>(`${this.apiUrl}`, model);
    }

    delete(label: string): Observable<object> {
        return this.http.delete(`${this.apiUrl}/${label}`);
    }

    getUrl(urlBase: string, filters: PoDisclaimer[], expandables: string[], page: number, pageSize: number): string {
        const urlParams = new Array<string>();

        if (page > 0) { urlParams.push(`page=${page}`); }
        if (pageSize > 0) urlParams.push(`pageSize=${pageSize}`);

        const lstExpandables = this.getExpandables(expandables);
        if (lstExpandables !== '') { urlParams.push(lstExpandables); }

        if (filters && filters.length > 0) {
            filters.map(filter => {
                urlParams.push(`${filter.property}=${filter.value}`);
            });
        }

        return `${urlBase}?${urlParams.join('&')}`;
    }

    getExpandables(expandables: string[]): string {
        let lstExpandables = '';

        if (expandables && expandables.length > 0) {
            expandables.map(expandable => {
                if (expandable !== '' && this.expandables.includes(expandable)) {
                    if (lstExpandables !== '') { lstExpandables = `${lstExpandables},`; }
                    lstExpandables = `${lstExpandables}${expandable}`;
                }
            });
        }

        if (lstExpandables !== '') { lstExpandables = `expand=${lstExpandables}`; }

        return lstExpandables;
    }
}
