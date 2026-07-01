import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatResponse {
  response: string;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:3000/api/chat';
  constructor(private http: HttpClient) {}

  // sendMessage(message: string) {
  //   return this.http.post('http://localhost:3000/api/chat', {
  //     message,
  //   });
  // }

  sendMessage(
    message: string,
    model: string = 'deepseek/deepseek-r1:free',
  ): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(this.apiUrl, {
      message,
      model,
    });
  }
}
