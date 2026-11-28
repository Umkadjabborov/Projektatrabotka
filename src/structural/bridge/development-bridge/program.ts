import { Developer } from './developer.interface.js';

export class Program {
  constructor(private readonly developer: Developer) {}

  develop(): void {
    console.log(`=== ${this.developer.constructor.name} dasturi ===`);
    this.developer.writeCode();
    this.developer.runTests();
  }
}
