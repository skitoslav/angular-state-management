import { Component } from '@angular/core';
import { ComponentBased } from './lib/component-based/component-based';
import { ServiceBased } from './lib/service-based/service-based';
import { ServiceBasedWithSingleState } from './lib/service-based-with-single-state/service-based-with-single-state';
import {
  ServiceBasedWithSingleStateV2
} from './lib/service-based-with-single-state-v2/service-based-with-single-state-v2';

@Component({
  selector: 'app-root',
  imports: [
    ComponentBased,
    ServiceBased,
    ServiceBasedWithSingleState,
    ServiceBasedWithSingleStateV2,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
