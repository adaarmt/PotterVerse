const movieTitles = document.querySelectorAll(".movieTitle");
const covers = document.querySelectorAll(".cover");
const releaseYears = document.querySelectorAll(".releaseYear");
const imdbler = document.querySelectorAll(".imdb");
const durationTimes = document.querySelectorAll(".durationTime");
const detayLinkleri = document.querySelectorAll(".detay-btn");

function renderMovies(filmlist) {
    for (let i = 0; i < filmlist.length; i++) {
        movieTitles[i].textContent = filmlist[i].movieTitle;
        covers[i].src = filmlist[i].cover;
        releaseYears[i].innerHTML = filmlist[i].releaseYear;
        imdbler[i].textContent = filmlist[i].imdb;
        durationTimes[i].textContent = filmlist[i].durationTime;
        detayLinkleri[i].href = `page2.html?id=${filmlist[i].id}`;
    }
}
renderMovies(movies);

function animateAndRender(newlist) {
    document.querySelectorAll(".movieCard").forEach(card => {
        card.classList.add("fade-out");
        setTimeout(() => {
            renderMovies(newlist);
            card.classList.remove("fade-out");
        }, 400);
    });
}

const butonName = document.getElementById("moviesButton");
const butonTarget = document.querySelector(".movieListBar");
butonName.addEventListener("click", function () {
    butonTarget.scrollIntoView({ behavior: "smooth" });
});

const butonHome = document.getElementById("home");
butonHome.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const butonSortRating = document.getElementById("rating");
const sortedRatingMovies = [...movies].sort((a, b) => b.rating - a.rating);
butonSortRating.addEventListener("click", function () {
    animateAndRender(sortedRatingMovies);
});

const butonSortDuration = document.getElementById("duration");
const sortedDurationMovies = [...movies].sort((c, d) => d.duration - c.duration);
butonSortDuration.addEventListener("click", function () {
    animateAndRender(sortedDurationMovies);
});

const butonReset = document.getElementById("reset");
butonReset.addEventListener("click", function () {
    animateAndRender(movies);
});