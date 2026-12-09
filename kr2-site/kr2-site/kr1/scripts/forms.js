// Подставляем в поле «Дата отправки сообщения» сегодняшнюю дату.
// Если скрипт не сработает, останется значение по умолчанию из HTML.
(function () {
    const field = document.getElementById('message_date');
    if (!field) return;
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    field.value = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
})();
