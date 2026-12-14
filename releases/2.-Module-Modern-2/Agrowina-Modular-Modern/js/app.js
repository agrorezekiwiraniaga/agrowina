// Entry point ES Module Agrowina.
// Script kompatibilitas dimuat berurutan oleh index.html agar global API lama
// dan inline onclick tetap berfungsi. Migrasi fungsi ke export/import dilakukan
// bertahap setelah pengujian tiap fitur.
import { APP_META } from "./config.js";
import { MODULE_REGISTRY } from "./module-registry.js";
import { escapeHTML, jsArg, rupiah } from "./utils.js";

// Jembatan kompatibilitas: kode klasik lama dan inline handler tetap dapat
// memanggil helper yang kini bersumber dari ES Module.
Object.assign(window, { escapeHTML, jsArg, rupiah });

const requiredGlobals = ["go", "render", "showModal", "closeModal", "toast", "escapeHTML", "jsArg", "rupiah"];
const missingGlobals = requiredGlobals.filter((name) => typeof window[name] !== "function");

window.AgrowinaRuntime = Object.freeze({
  ...APP_META,
  modules: MODULE_REGISTRY,
  compatibilityReady: missingGlobals.length === 0,
  missingGlobals
});

if (missingGlobals.length) {
  console.warn("[Agrowina] Global API belum tersedia:", missingGlobals);
}
