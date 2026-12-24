// ЛР1. Сохранение сообщения. Сичкар С. А., ИВТ-6.
const form = document.querySelector('#feedback-form');
if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const data = new FormData(form);
    const text = `Имя: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    const url = URL.createObjectURL(new Blob([text], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'message.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.querySelector('#result').textContent = 'Подготовлен файл message.txt. Сообщение не отправлено на сервер.';
  });
}