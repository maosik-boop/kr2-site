// Страница «DOM_JS. Считываем информацию из DOM».
// В консоли разработчика можно выполнить, например:
//   document.getElementsByTagName('p')[2].childNodes[1].innerText   // фамилия
//   document.getElementsByTagName('p')[3].childNodes[1].innerText   // имя
//   document.getElementsByTagName('p')[7].childNodes[1].innerText   // год рождения

function readFromDom() {
    const p = document.getElementsByTagName('p');
    const surname = p[2].childNodes[1].innerText;
    const name = p[3].childNodes[1].innerText;
    const year = p[7].childNodes[1].innerText;

    document.getElementById('domOutput').textContent =
        "> document.getElementsByTagName('p')[2].childNodes[1].innerText\n" +
        "'" + surname + "'\n" +
        "> document.getElementsByTagName('p')[3].childNodes[1].innerText\n" +
        "'" + name + "'\n" +
        "> document.getElementsByTagName('p')[7].childNodes[1].innerText\n" +
        "'" + year + "'";
}

document.getElementById('readDom').addEventListener('click', readFromDom);
