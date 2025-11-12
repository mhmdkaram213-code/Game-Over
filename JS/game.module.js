import { getGames } from "./test-code.js";
import { DisplayGame } from "./ui.module.js";

export class GameModule {
	constructor() {
		this.navLinks = document.querySelectorAll(".nav-link");
		this.container = document.getElementById("myDataGame");
	}

	async showGames(category) {
		this.container.innerHTML = `<div class="d-flex justify-content-center align-items-center py-5 w-100">
          <div class="spinner-border text-danger" style="width: 8rem; height: 8rem;" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>`;
		const games = await getGames(category);
		new DisplayGame(games).render();
	}

	init() {
		this.showGames("mmorpg");
		this.navLinks.forEach(link => {
			link.addEventListener("click", (e) => {
				e.preventDefault();
				const category = link.dataset.category;
				this.showGames(category);
				this.navLinks.forEach(l => l.classList.remove("active"));
				link.classList.add("active");
			});
		});
	}
}
