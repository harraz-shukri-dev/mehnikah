"use server";

export async function sendTelegramNotification(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const service = formData.get("service");
  const message = formData.get("message");

  // In a real app, these should be env variables
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn("Telegram Bot Token or Chat ID not configured.");
    return { success: false, error: "Configuration missing" };
  }

  const text = `
📸 *New Inquiry from Mehnikah* 📸
-----------------------------------
👤 *Name*: ${name}
📧 *Email*: ${email}
📱 *Phone*: ${phone}
💎 *Service*: ${service}
💬 *Message*: ${message}
-----------------------------------
  `;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
        parse_mode: "Markdown",
      }),
    });

    if (response.ok) {
      return { success: true };
    } else {
      const errorData = await response.json();
      console.error("Telegram API Error:", errorData);
      return { success: false, error: "Failed to send message" };
    }
  } catch (err) {
    console.error("Network Error:", err);
    return { success: false, error: "Network error" };
  }
}
