// index.js
function renderProjects() {
  listEl.innerHTML = "";

  projects.forEach((item) => {
    const card = document.createElement("div");
    card.dataset.id = item.id;

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt || item.title;

    const titleP = document.createElement("p");
    titleP.textContent = item.title;

    const contributionP = document.createElement("p");
    contributionP.textContent = `기여도 : ${item.contribution}`;

    const dateP = document.createElement("p");
    dateP.textContent = `날짜 : ${item.date}`;

    const descP = document.createElement("p");
    descP.textContent = `내용 : ${item.description}`;

    card.append(img, titleP, contributionP, dateP, descP);
    listEl.appendChild(card);
  });
}

loadAndRender();

loadJsonData();

