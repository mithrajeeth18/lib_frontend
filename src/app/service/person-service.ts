import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { PersonModel } from '../model/person-model';

@Injectable({
  providedIn: 'root',
})
export class PersonService
{
  
  private apiUrl = "http://localhost:5003/";

  constructor(private http: HttpClient) { }
  
  getPerson(): Observable<PersonModel[]>{
    return this.http.get<PersonModel[]>(this.apiUrl);
  }

  addPerson(person: PersonModel): Observable<PersonModel>
  {
    return this.http.post<PersonModel>(this.apiUrl, person);
  }
}
