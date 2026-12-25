// Arranca antes que la app para cubrir la carga
import { introOn, playIntro } from './intro.js';
if (introOn()) playIntro();
