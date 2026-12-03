import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import {
  DiplomaExamResponse,
  DiplomaResponse,
  Params,
} from '../model/diploma.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DiplomaService {
  private readonly diplomaUrl = `${environment.apiUrl}/api/diplomas`;

  private readonly httpClient = inject(HttpClient);

  getDiplomas(param: Params): Observable<DiplomaResponse> {
    const params = new HttpParams()
      .set('page', param.page)
      .set('limit', param.limit);

    return this.httpClient.get<DiplomaResponse>(`${this.diplomaUrl}`, {
      params,
    });
  }
  getDiplomaById(id: string): Observable<DiplomaExamResponse> {
    return this.httpClient.get<DiplomaExamResponse>(`${this.diplomaUrl}/${id}`);
  }
}
