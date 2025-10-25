# Инструкции по созданию GitHub репозитория

## 🚀 Создание репозитория на GitHub

### Вариант 1: Через веб-интерфейс GitHub

1. **Перейдите на GitHub.com** и войдите в свой аккаунт

2. **Нажмите кнопку "New"** или перейдите по ссылке: https://github.com/new

3. **Заполните информацию о репозитории:**
   - **Repository name:** `vless-vpn-generator`
   - **Description:** `VLESS VPN Generator - Website and Telegram Bot for generating VLESS keys`
   - **Visibility:** Public (или Private по желанию)
   - **Initialize with:** НЕ отмечайте никаких опций (у нас уже есть файлы)

4. **Нажмите "Create repository"**

5. **Подключите локальный репозиторий к GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/vless-vpn-generator.git
   git branch -M main
   git push -u origin main
   ```

### Вариант 2: Через GitHub CLI (если установлен)

```bash
# Создание репозитория
gh repo create vless-vpn-generator --public --description "VLESS VPN Generator - Website and Telegram Bot for generating VLESS keys"

# Подключение к удаленному репозиторию
git remote add origin https://github.com/YOUR_USERNAME/vless-vpn-generator.git
git branch -M main
git push -u origin main
```

## 📋 Команды для загрузки кода

После создания репозитория на GitHub выполните:

```bash
# Добавьте удаленный репозиторий (замените YOUR_USERNAME на ваш username)
git remote add origin https://github.com/YOUR_USERNAME/vless-vpn-generator.git

# Переименуйте ветку в main
git branch -M main

# Загрузите код на GitHub
git push -u origin main
```

## 🏷️ Создание релиза

После загрузки кода создайте первый релиз:

1. **Перейдите в раздел "Releases"** на странице репозитория
2. **Нажмите "Create a new release"**
3. **Заполните информацию:**
   - **Tag version:** `v1.0.0`
   - **Release title:** `VLESS VPN Generator v1.0.0`
   - **Description:** 
     ```
     🚀 Первый релиз VLESS VPN Generator!
     
     ✨ Особенности:
     - Современный веб-сайт с адаптивным дизайном
     - Telegram бот для генерации VLESS ключей
     - Интеграция с API keysray.com
     - Поддержка Instagram, YouTube, Discord
     - Выбор локации серверов (США, Европа, Азия)
     
     📱 Как использовать:
     1. Откройте index.html в браузере для веб-версии
     2. Настройте Telegram бота по инструкции в BOT_SETUP.md
     3. Наслаждайтесь быстрой генерацией VLESS ключей!
     ```

## 🔗 Полезные ссылки

- **GitHub Pages:** Автоматически создастся после загрузки кода
- **Issues:** Для сообщений об ошибках и предложений
- **Discussions:** Для обсуждения проекта
- **Actions:** Для настройки CI/CD (опционально)

## 📝 Дополнительные настройки

### Настройка GitHub Pages
1. Перейдите в Settings → Pages
2. Выберите Source: Deploy from a branch
3. Выберите Branch: main
4. Нажмите Save

### Настройка Topics (тегов)
Добавьте следующие теги в репозиторий:
- `vless`
- `vpn`
- `telegram-bot`
- `instagram`
- `youtube`
- `discord`
- `nodejs`
- `javascript`
- `html`
- `css`
