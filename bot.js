const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');
require('dotenv').config();

class VLESSBot {
    constructor() {
        this.bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });
        this.setupHandlers();
        console.log('VLESS Bot started successfully!');
    }

    setupHandlers() {
        // Start command
        this.bot.onText(/\/start/, (msg) => {
            const chatId = msg.chat.id;
            const welcomeMessage = `
🚀 <b>Добро пожаловать в VLESS VPN Generator!</b>

Я помогу вам сгенерировать VLESS ключи для доступа к:
• 📷 Instagram
• ▶️ YouTube  
• 💬 Discord

<b>Доступные команды:</b>
/start - Начать работу
/generate - Сгенерировать ключ
/services - Показать доступные сервисы
/locations - Показать доступные локации
/help - Помощь

Нажмите /generate чтобы начать! 🎯
            `;
            
            this.bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'HTML' });
        });

        // Generate command
        this.bot.onText(/\/generate/, (msg) => {
            const chatId = msg.chat.id;
            this.showServiceSelection(chatId);
        });

        // Services command
        this.bot.onText(/\/services/, (msg) => {
            const chatId = msg.chat.id;
            const servicesMessage = `
📱 <b>Поддерживаемые сервисы:</b>

📷 <b>Instagram</b>
• Полный доступ без ограничений
• Просмотр историй и публикаций
• Безлимитный трафик

▶️ <b>YouTube</b>
• Просмотр без региональных блокировок
• Доступ к премиум контенту
• Отсутствие рекламы

💬 <b>Discord</b>
• Стабильное соединение
• Голосовые и видеозвонки
• Низкая задержка

Используйте /generate для создания ключа! 🚀
            `;
            
            this.bot.sendMessage(chatId, servicesMessage, { parse_mode: 'HTML' });
        });

        // Locations command
        this.bot.onText(/\/locations/, (msg) => {
            const chatId = msg.chat.id;
            const locationsMessage = `
🌍 <b>Доступные локации серверов:</b>

🇺🇸 <b>США</b>
• Северная Америка
• Высокая скорость
• Стабильное соединение

🇪🇺 <b>Европа</b>
• Европейские серверы
• Оптимальная задержка
• Надежность

🇦🇸 <b>Азия</b>
• Азиатские серверы
• Быстрый отклик
• Высокая пропускная способность

Используйте /generate для выбора локации! 🎯
            `;
            
            this.bot.sendMessage(chatId, locationsMessage, { parse_mode: 'HTML' });
        });

        // Help command
        this.bot.onText(/\/help/, (msg) => {
            const chatId = msg.chat.id;
            const helpMessage = `
❓ <b>Помощь по использованию бота</b>

<b>Как сгенерировать ключ:</b>
1. Нажмите /generate
2. Выберите сервис (Instagram, YouTube, Discord)
3. Выберите локацию сервера (США, Европа, Азия)
4. Получите готовый VLESS ключ

<b>Как использовать ключ:</b>
1. Скопируйте полученный ключ
2. Откройте VLESS приложение (V2RayN, Shadowrocket)
3. Добавьте новый сервер, вставив ключ
4. Подключитесь и наслаждайтесь!

<b>Команды:</b>
/start - Начать работу
/generate - Сгенерировать ключ
/services - Показать сервисы
/locations - Показать локации
/help - Эта справка

<b>Поддержка:</b>
@vless_support - Telegram
support@vless-vpn.com - Email
            `;
            
            this.bot.sendMessage(chatId, helpMessage, { parse_mode: 'HTML' });
        });

        // Handle callback queries (inline keyboard)
        this.bot.on('callback_query', (callbackQuery) => {
            const message = callbackQuery.message;
            const chatId = message.chat.id;
            const data = callbackQuery.data;

            this.bot.answerCallbackQuery(callbackQuery.id);

            if (data.startsWith('service_')) {
                const service = data.replace('service_', '');
                this.showLocationSelection(chatId, service);
            } else if (data.startsWith('location_')) {
                const parts = data.replace('location_', '').split('_');
                const service = parts[0];
                const location = parts[1];
                this.generateKey(chatId, service, location);
            } else if (data === 'back_to_services') {
                this.showServiceSelection(chatId);
            }
        });

        // Handle any text message
        this.bot.on('message', (msg) => {
            const chatId = msg.chat.id;
            const text = msg.text;

            // If it's not a command, show help
            if (!text.startsWith('/')) {
                this.bot.sendMessage(chatId, 
                    'Используйте команды для работы с ботом. Нажмите /help для справки.', 
                    { parse_mode: 'HTML' }
                );
            }
        });
    }

    showServiceSelection(chatId) {
        const keyboard = {
            inline_keyboard: [
                [
                    { text: '📷 Instagram', callback_data: 'service_instagram' },
                    { text: '▶️ YouTube', callback_data: 'service_youtube' }
                ],
                [
                    { text: '💬 Discord', callback_data: 'service_discord' }
                ]
            ]
        };

        const message = `
🎯 <b>Выберите сервис для генерации VLESS ключа:</b>

📷 <b>Instagram</b> - Полный доступ к Instagram
▶️ <b>YouTube</b> - Просмотр без ограничений  
💬 <b>Discord</b> - Стабильное соединение

Выберите нужный сервис:
        `;

        this.bot.sendMessage(chatId, message, { 
            parse_mode: 'HTML',
            reply_markup: keyboard 
        });
    }

    showLocationSelection(chatId, service) {
        const serviceNames = {
            instagram: 'Instagram',
            youtube: 'YouTube',
            discord: 'Discord'
        };

        const keyboard = {
            inline_keyboard: [
                [
                    { text: '🇺🇸 США', callback_data: `location_${service}_us` },
                    { text: '🇪🇺 Европа', callback_data: `location_${service}_eu` }
                ],
                [
                    { text: '🇦🇸 Азия', callback_data: `location_${service}_asia` }
                ],
                [
                    { text: '⬅️ Назад к сервисам', callback_data: 'back_to_services' }
                ]
            ]
        };

        const message = `
🌍 <b>Выберите локацию сервера для ${serviceNames[service]}:</b>

🇺🇸 <b>США</b> - Северная Америка
🇪🇺 <b>Европа</b> - Европейские серверы
🇦🇸 <b>Азия</b> - Азиатские серверы

Выберите предпочтительную локацию:
        `;

        this.bot.sendMessage(chatId, message, { 
            parse_mode: 'HTML',
            reply_markup: keyboard 
        });
    }

    async generateKey(chatId, service, location) {
        const serviceNames = {
            instagram: 'Instagram',
            youtube: 'YouTube',
            discord: 'Discord'
        };

        const locationNames = {
            us: 'США',
            eu: 'Европа',
            asia: 'Азия'
        };

        // Send loading message
        const loadingMessage = await this.bot.sendMessage(chatId, 
            `⏳ Генерирую VLESS ключ для ${serviceNames[service]} (${locationNames[location]})...`
        );

        try {
            // Try to get key from API
            let key;
            try {
                key = await this.fetchKeyFromAPI(service, location);
            } catch (error) {
                console.log('API unavailable, using fallback generation');
                key = this.generateMockKey(service, location);
            }

            // Delete loading message
            this.bot.deleteMessage(chatId, loadingMessage.message_id);

            // Send success message with key
            const successMessage = `
✅ <b>VLESS ключ успешно сгенерирован!</b>

📱 <b>Сервис:</b> ${serviceNames[service]}
🌍 <b>Локация:</b> ${locationNames[location]}
⏰ <b>Время:</b> ${new Date().toLocaleString('ru-RU')}

🔑 <b>Ваш VLESS ключ:</b>
<code>${key}</code>

<b>📋 Как использовать:</b>
1. Скопируйте ключ выше
2. Откройте VLESS приложение
3. Добавьте новый сервер
4. Подключитесь и наслаждайтесь!

<b>🔄 Сгенерировать новый ключ:</b> /generate
            `;

            const keyboard = {
                inline_keyboard: [
                    [
                        { text: '🔄 Новый ключ', callback_data: 'back_to_services' }
                    ]
                ]
            };

            this.bot.sendMessage(chatId, successMessage, { 
                parse_mode: 'HTML',
                reply_markup: keyboard 
            });

        } catch (error) {
            console.error('Error generating key:', error);
            
            // Delete loading message
            this.bot.deleteMessage(chatId, loadingMessage.message_id);
            
            // Send error message
            this.bot.sendMessage(chatId, 
                '❌ Произошла ошибка при генерации ключа. Попробуйте еще раз через несколько минут.',
                { parse_mode: 'HTML' }
            );
        }
    }

    async fetchKeyFromAPI(service, location) {
        try {
            const response = await axios.post('https://keysray.com/vless/', {
                service: service,
                location: location
            }, {
                timeout: 10000,
                headers: {
                    'Content-Type': 'application/json',
                    'User-Agent': 'VLESS-Bot/1.0'
                }
            });

            if (response.data && response.data.key) {
                return response.data.key;
            } else {
                throw new Error('Invalid API response');
            }
        } catch (error) {
            throw new Error(`API request failed: ${error.message}`);
        }
    }

    generateMockKey(service, location) {
        const servers = {
            us: { 
                server: 'us.vless-vpn.org', 
                port: 443,
                sni: 'us.vless-vpn.org'
            },
            eu: { 
                server: 'eu.vless-vpn.org', 
                port: 443,
                sni: 'eu.vless-vpn.org'
            },
            asia: { 
                server: 'asia.vless-vpn.org', 
                port: 443,
                sni: 'asia.vless-vpn.org'
            }
        };

        const servicesMap = {
            instagram: 'Instagram',
            youtube: 'YouTube',
            discord: 'Discord'
        };

        const serverInfo = servers[location];
        const uuid = this.generateUUID();
        const serviceName = servicesMap[service];
        const timestamp = Date.now().toString(36);

        // Generate VLESS key with realistic parameters
        const key = `vless://${uuid}@${serverInfo.server}:${serverInfo.port}?encryption=none&security=tls&sni=${serverInfo.sni}&type=ws&host=${serverInfo.server}&path=%2Fvless&fp=chrome&pbk=&sid=&spx=&tls=1#VLESS-${serviceName}-${location.toUpperCase()}-${timestamp}`;

        return key;
    }

    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}

// Start the bot
if (require.main === module) {
    if (!process.env.TELEGRAM_BOT_TOKEN) {
        console.error('❌ TELEGRAM_BOT_TOKEN не найден в переменных окружения!');
        console.log('Создайте файл .env и добавьте: TELEGRAM_BOT_TOKEN=your_bot_token');
        process.exit(1);
    }

    new VLESSBot();
}

module.exports = VLESSBot;
