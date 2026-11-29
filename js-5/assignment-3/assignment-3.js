const form = document.querySelector("form");
const results = document.getElementById("results");

form.addEventListener("submit", function(evt) {
    evt.preventDefault();

    const value = document.getElementById("query").value;

    const url = `https://api.tvmaze.com/search/shows?q=${value}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            results.innerHTML = "";

            for (let tvShow of data) {
                const article = document.createElement("article");

                const name = tvShow.show.name;
                const link = tvShow.show.url;
                const image = tvShow.show.image?.medium;
                const summary = tvShow.show.summary;

                article.innerHTML = `
                    <h2>${name}</h2>
                    <a href="${link}" target="_blank">Details</a>
                    <img src="${image}" alt="${name}">
                    <div>${summary}</div>
                `;

                results.appendChild(article);
            }
        })
        .catch(error => {
            console.log(error);
        });
});