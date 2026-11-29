const form = document.querySelector("form");

form.addEventListener("submit", function(evt) {
    evt.preventDefault();

    const value = document.getElementById("query").value;

    const url = `https://api.tvmaze.com/search/shows?q=${value}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
        })
        .catch(error => {
            console.log(error);
        });
});