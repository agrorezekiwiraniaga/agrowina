// Entry point ES Module Agrowina.
// Script kompatibilitas dimuat berurutan oleh index.html agar inline handler lama tetap berfungsi.
import { APP_META } from "./config.js";
import { MODULE_REGISTRY } from "./module-registry.js";
import { escapeHTML, jsArg, rupiah } from "./utils.js";
import { installNavigationService } from "./navigation.js";
import { installModalService } from "./modal.js";
import { installAuthService } from "./auth.js";
import { installAccountService } from "./account.js";
import { formatPlantAge, installFarmService } from "./farms.js";
import { installMarketplaceService } from "./marketplace.js";
import { installChatService } from "./chat.js";
import { installNotificationService } from "./notifications.js";
import { installDashboardService } from "./dashboard.js";

// Jembatan kompatibilitas untuk helper yang sudah dimigrasikan.
Object.assign(window, { escapeHTML, jsArg, rupiah, ageText: formatPlantAge });

// Pasang service setelah semua script klasik selesai dimuat.
const navigation = installNavigationService(window);
const modal = installModalService(window);
const auth = installAuthService(window);
const account = installAccountService(window);
const farms = installFarmService(window);
const marketplace = installMarketplaceService(window);
const chat = installChatService(window);
const notifications = installNotificationService(window);
const dashboard = installDashboardService(window);

const requiredGlobals = ["go", "render", "showModal", "closeModal", "toast", "escapeHTML", "jsArg", "rupiah"];
const missingGlobals = requiredGlobals.filter((name) => typeof window[name] !== "function");

window.AgrowinaRuntime = Object.freeze({
  ...APP_META,
  modules: MODULE_REGISTRY,
  compatibilityReady: missingGlobals.length === 0,
  services: Object.freeze({
    navigation: navigation.installed,
    modal: modal.installed,
    auth: auth.installed,
    account: account.installed,
    farms: farms.installed,
    marketplace: marketplace.installed,
    chat: chat.installed,
    notifications: notifications.installed,
    dashboard: dashboard.installed
  }),
  missingGlobals
});

if (missingGlobals.length || !navigation.installed || !modal.installed || !auth.installed || !account.installed || !farms.installed || !marketplace.installed || !chat.installed || !notifications.installed || !dashboard.installed) {
  console.warn("[Agrowina] Ada API/service yang belum tersedia:", {
    missingGlobals,
    navigation: navigation.reason,
    modal: modal.reason,
    auth: auth.missing,
    account: account.missing,
    farms: farms.missing,
    marketplace: marketplace.missing,
    chat: chat.missing,
    notifications: notifications.missing,
    dashboard: dashboard.missing
  });
}
