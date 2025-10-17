import { Component, Input, input, signal, OnInit, OnDestroy } from '@angular/core';
import { DataService } from '../../data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-greeting',
  imports: [],
  templateUrl: './greeting.component.html',
  styleUrl: './greeting.component.scss'
})

export class GreetingComponent {

  //constructor(private dataService: DataService) {}

  custName = '';
  subscription: Subscription | undefined;

  @Input() message = 'Default Greeting Message';
  
  // async ngOnInit() {
  //   this.subscription = this.dataService.currentMessage.subscribe(message => this.custName = message);
  // }

  // ngOnDestroy() {
  //   this.subscription?.unsubscribe();
  // }

}