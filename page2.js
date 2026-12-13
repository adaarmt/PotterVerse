const params= new URLSearchParams(window.location.search)
const filmId=Number(params.get("id"));
console.log(filmId);

const selectedfilm=movies.find(film=>film.id ===filmId)|| movies[0];
console.log(selectedfilm);
document.body.classList.add(selectedfilm.tema);
document.getElementById("hero-banner").style.backgroundImage =`url('${selectedfilm.bg}')`
document.getElementById("title").innerHTML=selectedfilm.movieTitle;
document.getElementById("soz").innerHTML=selectedfilm.soz;
document.getElementById("cover").src=selectedfilm.cover;
document.getElementById("imdb").innerHTML=selectedfilm.imdb;
document.getElementById("date").innerHTML=selectedfilm.releaseYear;
document.getElementById("time").innerHTML=selectedfilm.durationTime;
document.getElementById("director").innerHTML=selectedfilm.director;
document.getElementById("brief").innerHTML=selectedfilm.brief;
document.getElementById("trailer").href=selectedfilm.fragman;
