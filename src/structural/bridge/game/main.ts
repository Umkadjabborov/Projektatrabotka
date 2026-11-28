import { CppDeveloper } from './cpp-developer.js';
import { GameFactory } from './game-factory.js';
import { isMainModule } from '../../../is-main.js';

export function runBridgeGameDemo(): void {
  console.log('=== Bridge Pattern (game) Demo ===');
  const racingGame = GameFactory.createGame('racing');
  const footballGame = GameFactory.createGame('football', new CppDeveloper());

  footballGame.developGame();
  racingGame.developGame();
}

if (isMainModule(import.meta.url)) {
  runBridgeGameDemo();
}
