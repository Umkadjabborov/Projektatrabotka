import { JavaDeveloper } from './java-developer.js';
import { KotlinDeveloper } from './kotlin-developer.js';
import { Program } from './program.js';
import { isMainModule } from '../../../is-main.js';

export function runBridgeDevelopDemo(): void {
  console.log('=== Bridge Pattern (develop) Demo ===');
  const javaDeveloper = new JavaDeveloper();
  const kotlinDeveloper = new KotlinDeveloper();

  const javaProgram = new Program(javaDeveloper);
  const kotlinProgram = new Program(kotlinDeveloper);

  javaProgram.develop();
  console.log('=====================');
  kotlinProgram.develop();
}

if (isMainModule(import.meta.url)) {
  runBridgeDevelopDemo();
}
