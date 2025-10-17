import { Component, signal } from '@angular/core';
import { GreetingComponent } from '../components/greeting/greeting.component';
import { CounterComponent } from '../components/counter/counter.component';

@Component({
  selector: 'app-home',
  imports: [GreetingComponent, CounterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  nameInputValue: string = '';

    async keyUpHandler(event: KeyboardEvent) {
    let key = event.key;
    
    console.log(`user typed \'${key}\' into the input`);
    console.log(`The input value is now: ${this.nameInputValue}`);
  }

  onInput(value: string) {
    this.nameInputValue = value;
    return this.nameInputValue;
  }

  homeMessage = signal(`Welcome to the Home Component${this.nameInputValue ? ', ' + this.nameInputValue : ''}!`);

  //the above method interacts with the inputTextBox by:
  /*
  1. Declaring #myInput on the element. This creates a template reference variable named myInput that holds a reference to the <input> DOM element.

  2. Declaring (input) within the same element. This is an event binding that listens for the input event, which fires every time the value of the input element changes.

  3. Defining then calling onInput(myInput.value) (in the related.ts file and the .html file). This calls the onInput method in your component, passing the current value of the input field (myInput.value) as an argument. 
  */


  }
