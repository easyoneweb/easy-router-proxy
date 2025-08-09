import { Request, Response } from 'express';
import axios from 'axios';

type RequestPayload = {
  phone_number: string;
  text: string;
}

export async function processDataHandler(req: Request, res: Response): Promise<void> {
  const { phone_number, text } = req.body as RequestPayload;
  await sendData(phone_number, text);

  res.status(200).json({ success: true });
}

async function sendData(phoneNumber: string, messageText: string): Promise<void> {
  const EASY_ROUTER_HOST = process.env.EASY_ROUTER_HOST;
  const EASY_ROUTER_LOGIN = process.env.EASY_ROUTER_LOGIN;
  const EASY_ROUTER_PASSWORD = process.env.EASY_ROUTER_PASSWORD;

  if (!EASY_ROUTER_HOST || !EASY_ROUTER_LOGIN || !EASY_ROUTER_PASSWORD) {
    return;
  }

  const encodedCredentials = Buffer.from(`${EASY_ROUTER_LOGIN}:${EASY_ROUTER_PASSWORD}`).toString('base64');

  try {
    await axios({
      method: 'POST',
      url: EASY_ROUTER_HOST + '/bot_message',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${encodedCredentials}`,
      },
      data: {
        phone_number: phoneNumber,
        text: messageText,
      }
    });
  } catch (error) {
    console.error(error);
  }
}