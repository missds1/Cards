const params = new URLSearchParams(window.location.search);

const setMovies = (movie) => {
    document.querySelector("#title").innerHTML = movie.name
    document.querySelector("#releaseDate").innerHTML = movie.releaseDate
    document.querySelector("#genreList").innerHTML = movie.genres
    document.querySelector("#ratingBadge").innerHTML = `Рейтинг: ${movie.rating}/5`
    document.querySelector("#description").innerHTML = movie.description
    document.querySelector("#cardImage").src = movie.cardImage


}


const getMovie = () => {
    const id = params.get("id")
    fetch(`https://68c7b9ad5d8d9f514732c30b.mockapi.io/api/v1/movie/${id}`)
    .then((response) => response.json())
    .then((data) => setMovies(data))
    
}
getMovie()