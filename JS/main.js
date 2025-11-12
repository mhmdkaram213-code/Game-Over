import { GameModule } from "./game.module.js";
import { GameDetailsModule } from "./details.module.js";

const gameApp = new GameModule();
gameApp.init();

const gameDetails = new GameDetailsModule();
gameDetails.init();
