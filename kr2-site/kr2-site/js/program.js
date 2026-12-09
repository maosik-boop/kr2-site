// Страница «Я и моя образовательная программа»: все данные берутся из файла data/program.json.

fetch("./data/program.json")
  .then(response => {
    if (!response.ok) throw new Error("Файл не найден: " + response.status);
    return response.json();
  })
  // Из объекта сразу достаём две части: program (о программе) и people (люди).
  .then(({ program, people }) => {
    // Название вкладки браузера и тексты на странице.
    document.title = program.title + " — Я и моя образовательная программа";
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-level").textContent = program.level;
    // textContent вставляет именно текст (не HTML), это безопаснее, чем innerHTML.
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    // Ссылку на сайт программы кладём в атрибут href.
    document.querySelector("#program-link").href = program.programUrl;

    // Для каждого человека строим карточку и склеиваем в одну строку.
    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <article class="card person">
          <img class="card-img" src="${person.photo}" alt="${person.alt}"
               onerror="this.onerror=null; this.src='${person.photoFallback}'">
          <div class="card-body">
            <p class="card-tag">${person.role}</p>
            <h3 class="card-title">${person.name}</h3>
            <p>${person.note}</p>
            <p class="contact">
              <a href="mailto:${person.email}">${person.email}</a>
              ${person.emailNote ? `<span class="muted">(${person.emailNote})</span>` : ""}
            </p>
            <ul class="link-list">
              ${person.links
                // Вложенный map: для каждой ссылки человека строим пункт списка.
                // Внешние ссылки (начинаются с http) открываем в новой вкладке.
                .map(link => `<li><a href="${link.url}" ${link.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${link.title}</a></li>`)
                .join("")}
            </ul>
          </div>
        </article>
      `)
      .join("");
  })
  .catch(error => {
    console.error("Не удалось загрузить данные программы:", error);
    document.querySelector("#people-list").innerHTML =
      `<p class="notice">Не удалось загрузить данные. Откройте сайт по адресу в интернете
       или через локальный сервер: браузер не читает JSON, если страницу открыли двойным щелчком из папки.</p>`;
  });
