const section = document.querySelector("section");

for (let i = 0; i < picArray.length; i++) {
    const article = document.createElement("article");

    article.classList.add("card");

    article.innerHTML = `
        <h2>${picArray[i].title}</h2>
        <figure>
            <img src="${picArray[i].medium}" alt="${picArray[i].title}">
            <figcaption>${picArray[i].caption}</figcaption>
        </figure>
        <p>${picArray[i].description}</p>
    `;

    section.appendChild(article);
}