import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PoDisclaimer, PoLookupFilteredItemsParams, PoLookupResponseApi } from '@po-ui/ng-components';
import { Observable } from 'rxjs';
import { ICustomer, Customer } from '../model/customer.model';
import { TotvsResponse } from 'dts-backoffice-util';

@Injectable()
export class CustomerService {
    private headers = { headers: { 'X-PO-Screen-Lock': 'true' } };

    //private apiBaseUrl = '/dts/datasul-rest/resources/prg/fin/v1/customer';
    private apiBaseUrl = '/customer';
    //private apiBaseUrl = 'http://localhost:3100/customer';
    //private apiBaseUrl = '/dts/datasul-rest/resources/prg/fin/v1/mdcustomer';
    //private apiBaseUrl = '/dts/datasul-rest/resources/prg/fin/v1/shareholder';

    //private apiUploadUrl = `/dts/datasul-rest/resources/prg/upload/v1/testeUpload`;
    private apiUploadUrl = `${this.apiBaseUrl}/addFile`;

    private expandables = [''];

    constructor(private http: HttpClient) { }

    getApiBaseUrl(): string {
        return this.apiBaseUrl;
    }

    getApiUploadUrl(): string {
        return this.apiUploadUrl;
    }

    query(filters: PoDisclaimer[], expandables: string[], page = 1, pageSize = 20): Observable<TotvsResponse<ICustomer>> {
        const url = this.getUrl(this.apiBaseUrl, filters, expandables, page, pageSize);

        return this.http.get<TotvsResponse<ICustomer>>(url, this.headers);
    }

    getById(id: string, expandables: string[]): Observable<ICustomer> {
        let lstExpandables = this.getExpandables(expandables);
        if (lstExpandables !== '') { lstExpandables = `?${lstExpandables}`; }

        return this.http.get<ICustomer>(`${this.apiBaseUrl}/${id}${lstExpandables}`, this.headers);
    }

    getMetadata(type = '', id = ''): Observable<object> {
        let url = `${this.apiBaseUrl}/metadata`;
        if (id) { url = `${url}/${id}`; }
        if (type) { url = `${url}/${type}`; }
        return this.http.get<TotvsResponse<ICustomer>>(url, this.headers);
    }

    getFilteredItems(params: PoLookupFilteredItemsParams): Observable<PoLookupResponseApi> {
        let filters: PoDisclaimer[] = [];
        if (params.filter && params.filter.length > 0) {
            filters.push({ property: 'code', value: params.filter });
        }

        let page = params.page || 0;
        let pageSize = params.pageSize || 0;

        const url = this.getUrl(this.apiBaseUrl, filters, [], page, pageSize);

        if (params.filterParams && params.filterParams.loading) {
            return this.http.get<PoLookupResponseApi>(url, this.headers);
        } else {
            return this.http.get<PoLookupResponseApi>(url);
        }
    }

    getObjectByValue(id: string): Observable<ICustomer> {
        return this.http.get<ICustomer>(`${this.apiBaseUrl}/${id}`);
    }

    create(model: ICustomer): Observable<ICustomer> {
        return this.http.post<ICustomer>(this.apiBaseUrl, model, this.headers);
    }

    update(model: ICustomer): Observable<ICustomer> {
        return this.http.put<ICustomer>(`${this.apiBaseUrl}/${Customer.getInternalId(model)}`, model, this.headers);
    }

    delete(id: string): Observable<object> {
        return this.http.delete(`${this.apiBaseUrl}/${id}`, this.headers);
    }

    disable(id: string): Observable<object> {
        return this.http.delete(`${this.apiBaseUrl}/${id}/disable`, this.headers);
    }

    block(id: string): Observable<object> {
        return this.http.post(`${this.apiBaseUrl}/${id}/block`, null, this.headers);
    }

    duplic(model: ICustomer): Observable<object> {
        return this.http.post(`${this.apiBaseUrl}/${Customer.getInternalId(model)}/duplic`, model, this.headers);
    }

    getFile(id: string): Observable<object> {
        const url = `/customer/${id}/file`;
        return this.http.get(url, this.headers);
    }

    getFileServer(id: string): Observable<Blob> {
        const url = `/customer/getFile/${id}`;
        return this.http.get(url, { responseType: 'blob' });
    }

    getQrCode(text: string): Observable<Blob> {
        const url = `/qrcode/download?text=${text}`;
        return this.http.get(url, { responseType: 'blob' });
    }

    changeStatus(id: string, status: number): Observable<ICustomer> {
        const model = { status: 0 };
        model.status = status;

        return this.http.post<ICustomer>(`${this.apiBaseUrl}/${id}/changeStatus`, model, this.headers);
    }

    getTotalByStatus(): Observable<TotvsResponse<object>> {
        return this.http.get<TotvsResponse<object>>('/customer/totByStatus', this.headers);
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
