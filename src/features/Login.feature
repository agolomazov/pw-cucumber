            # language: ru

            @regression
            Функция: Авторизация на сайте

            Структура сценария: Валидация формы - успех и ошибки
            Дано Я захожу на страницу авторизации
            Когда Я ввожу в форму Имя пользователя '<username>'
            И Я ввожу в форму Пароль '<password>'
            # И Я ожидаю 2 секунды
            И Я нажимаю на кнопку логина в форме
            Тогда Я должен буду увидеть alert с текстом '<expectedAlertText>'

            Примеры:
            | username  | password     | expectedAlertText    |
            | webdriver | websriver123 | validation succeeded |
            | webdriver | password123  | validation failed    |