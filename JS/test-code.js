const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'd501bbe926msha74d403320a6782p1e7947jsn7f95a0b5978b',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};
export async function getGames(category){
    try {
        const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,options);
        const result = await api.json();
        return result
    } catch (error) {
        console.error(error);
    }
};
export async function gameDetails(id){
    try {
        const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,options);
        const result = await api.json();
        console.log(result);
        return result
    } catch (error) {
        console.error(error);
    }
};