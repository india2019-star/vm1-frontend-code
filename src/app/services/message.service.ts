import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private BASE_URL = 'http://192.168.29.67:8080';

  constructor(private httpClient: HttpClient) { }


  getAllMessage(){
    return this.httpClient.get(this.BASE_URL + "/api/messages");
  }
}
