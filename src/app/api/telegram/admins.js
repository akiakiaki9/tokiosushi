export function getTelegramAdminChatIds() {
  const configuredIds = process.env.TELEGRAM_ADMIN_CHAT_IDS || process.env.TELEGRAM_ADMIN_CHAT_ID || '';
  return [...new Set(configuredIds.split(',').map((chatId) => chatId.trim()).filter(Boolean))];
}
