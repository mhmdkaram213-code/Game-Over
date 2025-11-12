import { gameDetails } from "./test-code.js";
import { DisplayGameDetails } from "./ui.module.js";

export class GameDetailsModule {
	constructor() {
		this.myDataGame = document.getElementById("myDataGame");
		this.detailsContainer = document.getElementById("myGameDetails");
		this.header = document.querySelector("header");
		this.navbar = document.querySelector("nav");
	}

	init() {
		// عرض التفاصيل عند الضغط على كارد
		this.myDataGame.addEventListener("click", async (e) => {
			const card = e.target.closest(".card-details");
			if (!card) return;

			const gameId = card.dataset.id;
			const data = await gameDetails(gameId);

			this.myDataGame.classList.add("d-none");
			this.header.classList.add("d-none");
			this.navbar.classList.add("d-none");

			const ui = new DisplayGameDetails(data);
			ui.render();
		});

		// زر الإغلاق
		this.detailsContainer.addEventListener("click", (e) => {
			if (e.target.id === "closeDetails") {
				this.detailsContainer.classList.add("d-none");
				this.myDataGame.classList.remove("d-none");
				this.header.classList.remove("d-none");
				this.navbar.classList.remove("d-none");
			}
		});
	}
}
