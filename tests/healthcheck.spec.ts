import { test, request } from '@playwright/test';
import axios from 'axios';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Загружаем .env
dotenv.config({
  path: path.resolve(__dirname, '..', '.env'),
});

// Переменные окружения
const TOKEN = process.env.TELEGRAM_TOKEN!;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID!;
const API_BASE = process.env.API_BASE_URL!;

// Функция отправки Telegram
async function sendTelegram(message: string) {
  try {
    await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: message,
      parse_mode: 'HTML'
    });
    console.log("Telegram sent:", message);
  } catch (e) {
    console.error("❌ Failed to send Telegram message:", e);
  }
}

test('Upscale API Healthcheck (never fails)', async () => {

  const api = await request.newContext({
    baseURL: API_BASE,
  });

  const endpoints = [
    '/invoices/all-currencies',
    '/invoices/fiat-currencies'
  ];

  let allOk = true;
  let report = `🟡 <b>Upscale API Healthcheck</b>\n\n`;

  for (const ep of endpoints) {

    let status = 0;

    try {
      const r = await api.get(ep, { timeout: 10_000 });
      status = r.status();
    } catch (err) {
      status = -1; // таймаут, соединение или другая ошибка
    }

    report += `<b>${ep}</b> → <code>${status}</code>\n`;

    if (status !== 200) {
      allOk = false;
    }
  }

  if (allOk) {
    await sendTelegram(`🟢 Все OK!\n\n${report}`);
  } else {
    await sendTelegram(`🔴 Ошибка в API!\n\n${report}`);
  }

  // ❗ТЕСТ НЕ ПАДАЕТ. НИКАКИХ expect.
  console.log("Healthcheck completed. Test will not fail.");
});

