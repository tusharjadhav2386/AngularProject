


import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../emp-model/empmodel';

@Injectable({
  providedIn: 'root',
})
export class EmpListService {

  private baseUrl="http://localhost:8080/DeatilsController/getEmployeesList";

  constructor(private httpclient:HttpClient){}

  getEmployeeList():Observable<Employee[]>{
    return this.httpclient.get<Employee[]>(`${this.baseUrl}`);
  }
  
}
