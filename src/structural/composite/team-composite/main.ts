import { runCompositeProjectDemo } from './project.js';
import { isMainModule } from '../../../is-main.js';

export function runMain(): void {
  runCompositeProjectDemo();
}

if (isMainModule(import.meta.url)) {
  runMain();
}
