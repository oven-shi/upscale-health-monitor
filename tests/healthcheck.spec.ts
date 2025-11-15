import { test, expect, request } from '@playwright/test';
import axios from 'axios';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Загружаем .env из корня проекта
dotenv.config({
  path: path.resolve(__dirname, '..', '.env'),
});

// DEBUG: выводим, подгрузились ли переменные
console.log("DEBUG TOKEN:", process.env.TELEGRAM_TOKEN);
console.log("DEBUG CHAT_ID:", process.env.TELEGRAM_CHAT_ID);
console.log("DEBUG API:", process.env.API_BASE_URL);

// ========================
// Переменные окружения
// ========================
const TOKEN = process.env.TELEGRAM_TOKEN!;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID!;
const API_BASE = process.env.API_BASE_URL!;

// ========================
// Функция отправки в Telegram
// ========================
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

// ========================
// Сам тест
// ========================
test('Upscale API Healthcheck', async () => {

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
    const r = await api.get(ep);

    const status = r.status();
    report += `<b>${ep}</b> → <code>${status}</code>\n`;

    if (status !== 200) {
      allOk = false;
    }

    expect(status, `${ep} returned ${status}`).toBe(200);
  }

  if (allOk) {
    await sendTelegram(`🟢 Все OK!\n\n${report}`);
  } else {
    await sendTelegram(`🔴 Ошибка в API!\n\n${report}`);
  }
});
