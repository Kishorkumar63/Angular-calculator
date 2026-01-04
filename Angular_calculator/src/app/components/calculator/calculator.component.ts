import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Data } from '@angular/router';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css',
})
export class CalculatorComponent implements OnInit {
  @ViewChild('display') inputElement!: ElementRef;
  currentOperation: string = '';
  previousInput: string = '';
  currentInput: string = '';
  constructor() {}
  ngOnInit(): void {}

  ngAfterViewInit() {}

  calculate() {
    if (this.previousInput === '' || this.currentInput === '') return;

    const prev = parseFloat(this.previousInput);
    const current = parseFloat(this.currentInput);
    let result;

    switch (this.currentOperation) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        if (current == 0) {
          alert('Cannot divide by zero');
          return;
        }
        result = prev / current;
        break;
      default:
        return;
    }
    this.currentInput = result.toString();
    this.currentOperation = '';
    this.previousInput = '';
    this.updateDisplay();
  }
  appendNumber(number: string) {
    this.currentInput += number;
    this.updateDisplay();
    console.log(this.previousInput);
  }
  appendOperation(operation: string) {
    if (this.currentInput == '') return;
    if (this.previousInput !== '') this.calculate();

    this.currentOperation = operation;
    this.previousInput = this.currentInput;
    console.log(this.previousInput);

    this.currentInput = '';
    this.updateDisplay();
  }
  updateDisplay() {
    this.inputElement.nativeElement.value = `${this.previousInput} ${this.currentOperation} ${this.currentInput}`;
  }
  clearDisplay() {
    this.previousInput = '';
    this.currentOperation = '';
    // this.inputElement.nativeElement.value = '';
    this.currentInput = '';
    this.updateDisplay();
  }
}
