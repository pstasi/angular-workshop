import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Use a BehaviorSubject to hold the current value of the text.
  // The value will be made available to all subscribers.
  private messageSource = new BehaviorSubject<string>('');
  currentMessage = this.messageSource.asObservable();
  
  constructor() { }

    // Call this method to change the value in the service
  changeMessage(message: string) {
  this.messageSource.next(message);
  }
}
