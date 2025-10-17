import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss'
})
export class CounterComponent {
  counterValue = signal(0);

  increment(event: MouseEvent)
  {
    this.counterValue.update(value => value + 1);
  }
  
  decrement(event: MouseEvent)
  {
    this.counterValue.update(value => value - 1);
  }

  reset(event: MouseEvent)
  {
    this.counterValue.set(0);
  }
}
