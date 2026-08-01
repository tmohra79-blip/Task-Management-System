import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../models/task';

@Injectable({providedIn:'root'})
export class Taskservice {
  constructor(private http:HttpClient){}
  private baseurl='http://127.0.0.1:3000'
  // private token = localStorage.getItem('token')
  gettaskname(userId:string):Observable<Task[]>{
    const token = localStorage.getItem('token')
    return this.http.get<Task[]>(`${this.baseurl}/tasks/find`,
      {headers:{authorization:token || ''}}
    )
  }
  createtask(task:Task):Observable<Task>{
    const token = localStorage.getItem('token')
    return this.http.post<Task>(`${this.baseurl}/tasks/addtask`,task,{headers:{authorization:token || ''}}) 
 }
 getTaskById(id: string): Observable<Task> {
  const token = localStorage.getItem('token');

  return this.http.get<Task>(
    `${this.baseurl}/tasks/findtaskbyid/${id}`,
    {
      headers: {
        authorization: token || ''
      }
    }
  );
}

updateTask(id: string, task: Task): Observable<Task> {
  const token = localStorage.getItem('token');

  return this.http.put<Task>(
    `${this.baseurl}/tasks/updatewhole/${id}`,
    task,
    {
      headers: {
        authorization: token || ''
      }
    }
  );
}
updateDeadline(id: string, deadline: string): Observable<any> {

  const token = localStorage.getItem('token');

  return this.http.patch(
    `${this.baseurl}/tasks/updatepart/${id}`,
    { deadline },
    {
      headers: {
        authorization: token || ''
      }
    }
  );

}
deleteTask(id: string): Observable<any> {

  const token = localStorage.getItem('token');

  return this.http.delete(
    `${this.baseurl}/tasks/deletetask/${id}`,
    {
      headers: {
        authorization: token || ''
      }
    }
  );

}
}
