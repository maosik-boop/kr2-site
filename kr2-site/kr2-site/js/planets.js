// Страница «Планеты»: один блок-шаблон повторяется для каждого объекта из файла data/planets.json.

// 1. fetch() отправляет запрос за файлом. Он возвращает «обещание» (Promise):
//    результат придёт позже, поэтому дальше идёт цепочка .then(...).
fetch("./data/planets.json")
  // 2. Проверяем, что файл найден (код ответа 200), и превращаем текст JSON в массив JavaScript.
  .then(response => {
    if (!response.ok) throw new Error("Файл не найден: " + response.status);
    return response.json();
  })
  // 3. planets — массив из 9 объектов. Для каждого строим HTML-карточку.
  .then(planets => {
    const html = planets
      // map() вызывает функцию для каждого элемента массива и собирает массив строк.
      // Внутри обратных кавычек ` ` можно вставлять значения через ${...}.
      .map(planet => `
        <article class="card planet" id="${planet.id}">
          <img class="card-img" src="${planet.image}" alt="${planet.alt}">
          <div class="card-body">
            <p class="card-tag">${planet.group}</p>
            <h3 class="card-title">${planet.name}</h3>
            <p>${planet.description}</p>
            <dl class="facts">
              <div><dt>Диаметр</dt><dd>${planet.diameter}</dd></div>
              <div><dt>Расстояние от Солнца</dt><dd>${planet.distance}</dd></div>
              <div><dt>Период обращения</dt><dd>${planet.period}</dd></div>
              <div><dt>Спутники</dt><dd>${planet.moons}</dd></div>
            </dl>
          </div>
        </article>
      `)
      // 4. join("") склеивает массив строк в одну строку (без запятых между карточками).
      .join("");

    // 5. Находим на странице контейнер с id="planet-list" и записываем в него готовый HTML.
    document.querySelector("#planet-list").innerHTML = html;
    // Сколько карточек получилось — выводим в текст на странице.
    document.querySelector("#planet-count").textContent = planets.length;
  })
  // 6. Если что-то пошло не так, показываем понятное сообщение на странице и ошибку в консоли.
  .catch(error => {
    console.error("Не удалось загрузить данные о планетах:", error);
    document.querySelector("#planet-list").innerHTML =
      `<p class="notice">Не удалось загрузить данные. Откройте сайт по адресу в интернете
       или через локальный сервер: браузер не читает JSON, если страницу открыли двойным щелчком из папки.</p>`;
  });
