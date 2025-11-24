            # language: ru

            Функция: Авторизация на сайте

            Структура сценария: Валидация формы - успех и ошибки
            Дано Я открываю главную страницу сайта
            Когда Я жму по ссылке Login Portal
            И Я переключаюсь в браузере на вновь открытый таб
            И Я ввожу в форму Имя пользователя '<username>'
            И Я ввожу в форму Пароль '<password>'
            И Я нажимаю на кнопку логина в форме
            Тогда Я должен буду увидеть алерт с текстом '<expectedAlertText>'

            Примеры:
            | username  | password     | expectedAlertText    |
            | webdriver | websriver123 | validation succeeded |
            | webdriver | password123  | validation failed    |