import { BankApp } from './bank-app.js';
import { isMainModule } from '../../is-main.js';

export function runProxyDemo(): void {
  BankApp.run();
}

if (isMainModule(import.meta.url)) {
  runProxyDemo();
}
