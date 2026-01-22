import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private readonly botToken: string | undefined;
  private readonly apiUrl: string;

  constructor() {
    this.botToken = process.env.TG_BOT_TOKEN;
    if (!this.botToken) {
      this.logger.warn('TG_BOT_TOKEN is not set in environment variables');
    }
    this.apiUrl = `https://api.telegram.org/bot${this.botToken || ''}`;
  }

  async sendNotification(chatId: string, message: string): Promise<void> {
    if (!this.botToken) {
      this.logger.warn(
        'Cannot send notification: TG_BOT_TOKEN is not configured',
      );
      return;
    }

    try {
      await axios.post(`${this.apiUrl}/sendMessage`, {
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      });
      this.logger.log(`Notification sent to chat ${chatId}`);
    } catch (error) {
      this.logger.error(
        `Failed to send Telegram notification: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  async notifyUserVisit(
    ip: string,
    userAgent: string,
    timestamp: Date,
  ): Promise<void> {
    const chatId = process.env.TG_CHAT_ID;
    if (!chatId) {
      this.logger.warn('TG_CHAT_ID is not set, skipping notification');
      return;
    }

    const message = `
🔗 <b>Новый переход по ссылке</b>

📅 Время: ${timestamp.toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}
🌐 IP: ${ip}
💻 User Agent: ${userAgent}
✅ Пользователь перенаправлен на VK
    `.trim();

    await this.sendNotification(chatId, message);
  }
}
