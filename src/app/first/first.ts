import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-first',
  imports: [FormsModule],
  templateUrl: './first.html',
  styleUrl: './first.css',
})
export class First {
  num1: number = 0;
  num2: number = 0;

  @Output() result = new EventEmitter<number>();

  calculate(operation: string) {
    let answer: number;
    switch (operation) {
      case '+':
        answer = this.num1 + this.num2;
        break;
      case '-':
        answer = this.num1 - this.num2;
        break;
      case '*':
        answer = this.num1 * this.num2;
        break;
      case '/':
        answer = this.num2 !== 0 ? this.num1 / this.num2 : NaN;
        break;
      default:
        answer = NaN;
        break;
    }
    this.result.emit(answer);
  }

  
}
