import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../models/task';

@Injectable({providedIn:'root'})
export class Taskservice {
  constructor(private http:HttpClient){}
  private baseurl='http://127.0.0.1:3000'
  private token = localStorage.getItem('token')
  gettaskname(userId:string):Observable<Task[]>{
    return this.http.get<Task[]>(`${this.baseurl}/tasks/find`,
      {headers:{authorization:`${this.token}`}}
    )
  }
  createtask(task:Task):Observable<Task>{
    return this.http.post<Task>(`${this.baseurl}/tasks/addtask`,task,{headers:{authorization:`${this.token}`}}) 
 }
}
