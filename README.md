# Voice Bot

Пример проекта для голосового бота с использованием Voximplant, MiniMax и Yandex SpeechKit.

## Структура

```
voximplant/
  scenario-minimax-inbound.js

gateway/
  server.js
  minimax.js
  yandex-asr.js
  utils/audio.js
  package.json
  .env.example
```

## Запуск локально

1. Установите зависимости:
   ```bash
   cd gateway
   npm install
   ```
2. Создайте файл `.env` на основе `.env.example` и заполните ключи MiniMax и Yandex.
3. Запустите шлюз:
   ```bash
   npm start
   ```
4. Загрузите сценарий из `voximplant/scenario-minimax-inbound.js` в приложение Voximplant и укажите WebSocket URL вашего шлюза (например, через ngrok).

## Развёртывание на сервере

Скопируйте каталог `gateway` на сервер с Node.js, заполните `.env` и запустите `npm start`. Убедитесь, что порт, указанный в переменной `PORT`, доступен из интернета, и обновите WebSocket URL в сценарии Voximplant.
