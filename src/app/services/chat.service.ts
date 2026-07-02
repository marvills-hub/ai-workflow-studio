import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatResponse {
  success: boolean;
  workflow: {
    planner: {
      model: string;
    };
    estimator: {
      model: string;
    };
    reviewer: {
      model: string;
    };
  };
  response: string;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:3000/api/chat';

  constructor(private http: HttpClient) {}

  sendMessage(message: string): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(this.apiUrl, {
      message,
    });
  }
}

// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';

// export interface WorkflowEvent {
//   type: string;
//   data: any;
// }

// @Injectable({
//   providedIn: 'root',
// })
// export class ChatService {
//   private apiUrl = 'http://localhost:3000/api/chat';

//   constructor() {}

//   startWorkflow(message: string): Observable<WorkflowEvent> {
//     return new Observable((observer) => {
//       const eventSource = new EventSource(
//         `${this.apiUrl}?message=${encodeURIComponent(message)}`,
//       );

//       const eventNames = [
//         'planner-start',
//         'planner-complete',
//         'construction-start',
//         'construction-complete',
//         'reviewer-start',
//         'reviewer-complete',
//         'finished',
//         'error',
//       ];

//       eventNames.forEach((eventName) => {
//         eventSource.addEventListener(eventName, (event: MessageEvent) => {
//           observer.next({
//             type: eventName,
//             data: JSON.parse(event.data),
//           });

//           if (eventName === 'finished') {
//             eventSource.close();
//             observer.complete();
//           }

//           if (eventName === 'error') {
//             eventSource.close();
//             observer.error(JSON.parse(event.data));
//           }
//         });
//       });

//       eventSource.onerror = (err) => {
//         console.error(err);
//         eventSource.close();
//         observer.error(err);
//       };

//       return () => {
//         eventSource.close();
//       };
//     });
//   }
// }

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface ChatResponse {
//   response: string;
// }

// @Injectable({
//   providedIn: 'root',
// })
// export class ChatService {
//   private apiUrl = 'http://localhost:3000/api/chat';
//   constructor(private http: HttpClient) {}

//   // sendMessage(message: string) {
//   //   return this.http.post('http://localhost:3000/api/chat', {
//   //     message,
//   //   });
//   // }

//   sendMessage(
//     message: string,
//     model: string = 'deepseek/deepseek-r1:free',
//   ): Observable<ChatResponse> {
//     return this.http.post<ChatResponse>(this.apiUrl, {
//       message,
//       model,
//     });
//   }
// }
