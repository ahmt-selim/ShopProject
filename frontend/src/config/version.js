// Uygulama sürümü doğrudan frontend/package.json içindeki "version" alanından okunur.
// Sürüm artırmak için sadece package.json'u güncelleyin (örn. `npm version minor`),
// böylece ekranda gösterilen sürüm ile paket sürümü birbirinden ayrışamaz.
import pkg from '../../package.json';

// "1.4.0" -> "1.4" (sondaki sıfırları gizle), "1.4.1" -> "1.4.1"
export const APP_VERSION = pkg.version.replace(/\.0+$/, '');
export const APP_VERSION_LABEL = `v${APP_VERSION}`;
