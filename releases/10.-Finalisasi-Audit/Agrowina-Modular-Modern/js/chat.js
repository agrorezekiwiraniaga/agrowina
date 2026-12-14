// Chat and communication service for Agrowina.
// Conversation state and UI rendering remain in the legacy layer during migration.
const CHAT_HOOKS = Object.freeze([
  ["messages", "conversation-list-render"],
  ["chatListHtml", "conversation-list-build"],
  ["filterChats", "conversation-search"],
  ["startChat", "conversation-start"],
  ["openChat", "conversation-open"],
  ["sendMessage", "message-send"],
  ["sendAttachment", "attachment-send"],
  ["openProposal", "proposal-form-open"],
  ["submitProposal", "proposal-submit"],
  ["openBusinessProfileChat", "business-chat-start"]
]);

export function installChatService(target = window) {
  if (target.AgrowinaChat?.installed) return target.AgrowinaChat;

  const wrapped = [];
  const missing = [];
  for (const [apiName, action] of CHAT_HOOKS) {
    const original = target[apiName];
    if (typeof original !== "function") {
      missing.push(apiName);
      continue;
    }
    target[apiName] = function (...args) {
      const result = original.apply(this, args);
      if (typeof target.dispatchEvent === "function" && typeof target.CustomEvent === "function") {
        target.dispatchEvent(new target.CustomEvent("agrowina:chat-action", {
          detail: { action, api: apiName, args }
        }));
      }
      return result;
    };
    wrapped.push(apiName);
  }

  const service = Object.freeze({
    installed: missing.length === 0,
    wrapped: Object.freeze(wrapped),
    missing: Object.freeze(missing)
  });
  target.AgrowinaChat = service;
  return service;
}
