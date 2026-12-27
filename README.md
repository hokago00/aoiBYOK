# aoiBYOK

[English](#english) · [Русский](#русский)

## English

Aoi: a single-file BYOK AI chat client for your phone. Bring your own API key, no sign-up.

### Features

- **One file.** The whole app is `index.html`, with no build step and no external scripts.
- **Many providers.** OpenAI, Anthropic, Google Gemini, DeepSeek, Qwen, Z.ai, Groq, Mistral, Moonshot, xAI, NVIDIA, OpenRouter, or any custom endpoint.
- **Chats.** Saved history, search and export to Markdown.
- **Prompts and characters.** Global, per-chat and per-character system prompts.
- **Images.** Attach pictures (support depends on the model).
- **Settings.** Temperature, max tokens, Top P and themes.
- **Backup.** Export and import all data as JSON, with or without API keys.
- **Languages.** English and Russian.

### Quick start

1. Download `index.html` and open it in your browser, or host it on any static hosting.
2. Choose a language.
3. Add a provider and paste your API key.
4. Start chatting.

### Privacy

API keys, chats and images are stored in your browser (IndexedDB). There is no account.

Requests go to your AI provider. Some providers (DeepSeek, xAI, Z.ai, NVIDIA) may block direct requests from a browser. In auto mode, Aoi then retries through the Aoi proxy, a Cloudflare Worker. **Your API key and messages pass through that proxy.** The code in `worker.js` does not store or log them.

If you don’t want that, turn the proxy off in the provider profile or use your own.

### Your own proxy

1. Create a Worker in the Cloudflare dashboard.
2. Paste the code from `worker.js` and deploy it.
3. In the provider profile, choose your own proxy and enter the Worker URL.

To allow another API host, add it to the `ALLOWED` list in `worker.js`.

### Bugs and feedback

Telegram: [@aoiBYOK_bot](https://t.me/aoiBYOK_bot)

## Русский

Aoi — ИИ-чат для телефона в одном файле. Нужен только свой API-ключ, регистрации нет.

### Возможности

- **Один файл.** Всё приложение — это `index.html`, без сборки и внешних скриптов.
- **Много провайдеров.** OpenAI, Anthropic, Google Gemini, DeepSeek, Qwen, Z.ai, Groq, Mistral, Moonshot, xAI, NVIDIA, OpenRouter или свой адрес.
- **Чаты.** История сохраняется, есть поиск и экспорт в Markdown.
- **Промпты и персонажи.** Общий системный промпт, для отдельного чата и для персонажа.
- **Картинки.** Можно прикреплять (зависит от модели).
- **Настройки.** Температура, макс. токенов, Top P и темы.
- **Резервная копия.** Экспорт и импорт всех данных в JSON, с API-ключами или без.
- **Языки.** Русский и английский.

### Быстрый старт

1. Скачай `index.html` и открой в браузере или выложи на любой статический хостинг.
2. Выбери язык.
3. Добавь провайдера и вставь свой API-ключ.
4. Начинай чат.

### Приватность

API-ключи, чаты и картинки хранятся в твоём браузере (IndexedDB). Аккаунта нет.

Запросы идут к твоему ИИ-провайдеру. Некоторые (DeepSeek, xAI, Z.ai, NVIDIA) могут не пускать прямые запросы из браузера. Тогда в авторежиме Aoi повторяет запрос через прокси Aoi (Cloudflare Worker). **Твой API-ключ и сообщения проходят через этот прокси.** Код в `worker.js` их не сохраняет и не логирует.

Если тебе это не подходит, отключи прокси в профиле провайдера или поставь свой.

### Свой прокси

1. Создай Worker в панели Cloudflare.
2. Вставь код из `worker.js` и задеплой.
3. В профиле провайдера выбери свой прокси и укажи адрес Worker.

Чтобы разрешить другой API, добавь его хост в список `ALLOWED` в `worker.js`.

### Баги и отзывы

Telegram: [@aoiBYOK_bot](https://t.me/aoiBYOK_bot)
