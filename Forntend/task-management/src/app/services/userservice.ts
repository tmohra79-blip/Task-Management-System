import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({providedIn:'root'})
export class Userservice {
  constructor(private http: HttpClient) {}
  private baseurl = 'http://127.0.0.1:3000';
  private token = localStorage.getItem('token')
  getuserdata(_id:string): Observable<User> {
    return this.http.get<User>(`${this.baseurl}/users/findbyid/${_id}`,
      {headers:{authorization:`${this.token}`}});

  }
}

