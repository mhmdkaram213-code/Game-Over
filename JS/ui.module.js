export class DisplayGame {
	constructor(games) {
		this.games = games;
	}

	render() {
		let cartona = "";
		for (const game of this.games) {
			cartona += `
			<div class="card-details col-md-3 rounded-3" data-id="${game.id}">
				<div class="card bg-transparent position-relative">
					<img src="${game.thumbnail}" alt="${game.title}">
					<div class="layer position-absolute top-0 start-0 end-0 bottom-0 bg-black bg-opacity-50"></div>
					<div class="card-body">
						<div class="d-flex justify-content-between align-items-center pb-2">
							<h5 class="card-title">${game.title}</h5>
							<button class="btn text-white py-1 px-2">Free</button>
						</div>
						<p class="card-text text-center">${game.short_description}</p>
					</div>
					<div class="list-group pt-3 px-3 d-flex flex-row justify-content-between align-items-center">
						<p>${game.genre}</p>
						<p>${game.platform}</p>
					</div>
				</div>
			</div>`;
		}
		document.getElementById("myDataGame").innerHTML = cartona;
	}
}

export class DisplayGameDetails {
	constructor(detail) {
		this.detail = detail;
		this.container = document.getElementById("myGameDetails");
	}

	render() {
		this.container.innerHTML = `
		<section class="game-details mt-4">
			<div class="container">
				<header class="d-flex justify-content-between align-items-center mb-4">
					<h2 class="text-white">Game Details</h2>
					<i class="fa-solid fa-x text-secondary fs-3" id="closeDetails" style="cursor:pointer"></i>
				</header>
				<div class="row">
					<div class="col-md-4">
						<img src="${this.detail.thumbnail}" alt="${this.detail.title}" class="w-100 rounded">
					</div>
					<div class="col-md-8 text-white">
						<h3 class="mb-3">${this.detail.title}</h3>
						<p class="mb-2">Category: <span class="badge bg-info">${this.detail.genre}</span></p>
						<p class="mb-2">Platform: <span class="badge bg-info">${this.detail.platform}</span></p>
						<p class="mb-2">Status: <span class="badge bg-info">${this.detail.status}</span></p>
						<p class="mt-3">${this.detail.description}</p>
						<a class="btn btn-outline-warning mt-3" href="${this.detail.game_url}" target="_blank">Show Game</a>
					</div>
				</div>
			</div>
		</section>`;
		this.container.classList.remove("d-none");
	}
}


