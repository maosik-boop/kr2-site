// Страница «Изменяем кириллицу на латиницу по клику».
// Меняем в DOM фамилию, имя и год рождения (год — римскими цифрами).

// Транслитерация по правилам для загранпаспорта РФ (ICAO)
const TABLE = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z',
    и: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
    с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh',
    щ: 'shch', ъ: 'ie', ы: 'y', ь: '', э: 'e', ю: 'iu', я: 'ia'
};

function transliterate(text) {
    let out = '';
    for (const ch of text) {
        const low = ch.toLowerCase();
        if (low in TABLE) {
            const lat = TABLE[low];
            out += (ch !== low) ? lat.charAt(0).toUpperCase() + lat.slice(1) : lat;
        } else {
            out += ch;
        }
    }
    return out;
}

function toRoman(num) {
    const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
                 [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let res = '';
    for (const [value, sym] of map) {
        while (num >= value) { res += sym; num -= value; }
    }
    return res;
}

// элементы, которые будем менять
const ids = ['surname', 'first_name', 'birth_year'];
const original = {};
ids.forEach(id => { original[id] = document.getElementById(id).innerText; });

function toLatin() {
    document.getElementById('surname').innerText = transliterate(original.surname);
    document.getElementById('first_name').innerText = transliterate(original.first_name);
    document.getElementById('birth_year').innerText = toRoman(parseInt(original.birth_year, 10));
}

function toCyrillic() {
    ids.forEach(id => { document.getElementById(id).innerText = original[id]; });
}

document.getElementById('toLatin').addEventListener('click', toLatin);
document.getElementById('toCyrillic').addEventListener('click', toCyrillic);
document.getElementById('for_click').addEventListener('click', toLatin);
