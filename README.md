# SkyGram: APK и SMS

## Собрать APK (без Android Studio)
1. Создайте репозиторий на GitHub и загрузите в него всё содержимое этой папки (ветка main).
2. Откройте вкладку Actions, выберите Build APK и нажмите Run workflow.
3. Через пару минут скачайте архив SkyGram-apk, внутри app-debug.apk. Установите его на телефон.
Это debug-сборка. Для Google Play нужна подписанная release-сборка.

## Настоящие SMS
Из самого приложения SMS отправить нельзя, нужен сервер и SMS-провайдер.
1. Заведите аккаунт Twilio, создайте Verify Service, возьмите SID, токен и Verify SID.
2. Запустите server/: скопируйте .env.example в переменные окружения, затем npm install и npm start. Подойдёт Render, Railway или свой VPS. Нужен HTTPS.
3. В www/index.html найдите const SMS_API='' и впишите адрес сервера, например const SMS_API='https://sms.example.com'. Номера вводите в международном формате, например +7900...
4. Соберите APK заново.
Пока SMS_API пустой, приложение работает в демо-режиме: код показывается на экране.
