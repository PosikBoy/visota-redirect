import { Controller, Get, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { TelegramService } from '../telegram/telegram.service';

@Controller()
export class TrackingController {
  private readonly redirectUrl = 'https://vk.com/wall-108180312_10193';

  constructor(private readonly telegramService: TelegramService) {}

  @Get()
  trackAndRedirect(@Req() req: Request, @Res() res: Response) {
    // Get real IP from proxy headers (X-Forwarded-For, X-Real-IP)
    const ip =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      (req.headers['x-real-ip'] as string) ||
      req.ip ||
      req.socket.remoteAddress ||
      'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const timestamp = new Date();

    // Send notification to Telegram asynchronously
    this.telegramService
      .notifyUserVisit(ip, userAgent, timestamp)
      .catch((error) => {
        console.error('Failed to send Telegram notification:', error);
      });

    // Redirect user immediately
    res.redirect(302, this.redirectUrl);
  }
}
