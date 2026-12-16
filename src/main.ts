import './style.css';
import { BattleworldEngine } from './engine/BattleworldEngine';
import { Hud } from './ui/Hud';

const appContainer = document.getElementById('app');
const canvas = document.getElementById('battleworld-canvas');

if (!(appContainer instanceof HTMLElement) || !(canvas instanceof HTMLCanvasElement)) {
  throw new Error('Elementos raiz #app ou #battleworld-canvas não encontrados.');
}

const engine = new BattleworldEngine(canvas);
const hud = new Hud(engine, appContainer);

window.addEventListener('beforeunload', () => {
  hud.dispose();
  engine.dispose();
});
