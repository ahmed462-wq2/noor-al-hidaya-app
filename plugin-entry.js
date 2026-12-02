import { registerPlugin } from '@capacitor/core';

// Capacitor 7 plugins must be registered/imported as modules; the old
// window.Capacitor.Plugins registry is deprecated and is not reliable.
const LocalNotifications = registerPlugin('LocalNotifications');
const Geolocation = registerPlugin('Geolocation');

window.NoorPlugins = {
  LocalNotifications,
  Geolocation,
};
