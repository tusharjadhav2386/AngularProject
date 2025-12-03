import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmpmoduleModule } from './empmodule/empmodule-module';
import { EmpList } from './emp-list/emp-list';
@Component({
  selector: 'app-root',
  imports: [EmpList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-fullstack-app');
 
}
