// Plasma desktop script: the bars in the screenshots. Run with
//   qdbus6 org.kde.plasmashell /PlasmaShell org.kde.PlasmaShell.evaluateScript "$(cat config/plasma/bars.js)"
// It REMOVES EVERY EXISTING PLASMA PANEL first, so running it again gives the same result.
//
// Top: full-width bar, adaptive opacity: launcher, global menu, spacers, system tray (no clock;
// the clock is a rammi panel). Bottom: centred, fit-to-content, floating, translucent dock that
// dodges windows, with the running apps; pin your own.

panels().forEach(function (p) { p.remove(); });

var top = new Panel("org.kde.panel");
top.location = "top";
top.height = 32;
top.lengthMode = "fill";
top.alignment = "center";
top.floating = false;
top.hiding = "none";
top.opacity = "adaptive";

var kickoff = top.addWidget("org.kde.plasma.kickoff");
kickoff.currentConfigGroup = ["General"];
kickoff.writeConfig("icon", "start-here-kde");
kickoff.writeConfig("applicationsDisplay", 0);
kickoff.writeConfig("systemFavorites", "suspend\\,hibernate\\,reboot\\,shutdown");
kickoff.currentConfigGroup = ["Shortcuts"];
kickoff.writeConfig("global", "Alt+F1");

var appmenu = top.addWidget("org.kde.plasma.appmenu");
appmenu.currentConfigGroup = ["General"];
appmenu.writeConfig("containmentType", "Plasma");
appmenu.writeConfig("lengthFirstMargin", 6);
appmenu.writeConfig("lengthLastMargin", 4);
appmenu.writeConfig("lengthMarginsLock", false);
appmenu.writeConfig("showIcon", false);

top.addWidget("org.kde.plasma.panelspacer");
top.addWidget("org.kde.plasma.panelspacer");
top.addWidget("org.kde.plasma.marginsseparator");

var tray = top.addWidget("org.kde.plasma.systemtray");
var trayItems = "org.kde.kdeconnect,org.kde.plasma.cameraindicator,org.kde.plasma.clipboard," +
  "org.kde.plasma.devicenotifier,org.kde.plasma.manage-inputmethod,org.kde.plasma.notifications," +
  "org.kde.plasma.keyboardindicator,org.kde.plasma.weather,org.kde.plasma.battery," +
  "org.kde.plasma.brightness,org.kde.plasma.dwellclicker,org.kde.plasma.keyboardlayout," +
  "org.kde.plasma.networkmanagement,org.kde.plasma.volume,org.kde.plasma.bluetooth,org.kde.kscreen";
tray.currentConfigGroup = ["General"];
tray.writeConfig("extraItems", trayItems.split(","));
tray.writeConfig("shownItems", ["org.kde.plasma.bluetooth", "org.kde.kscreen"]);
tray.writeConfig("hiddenItems", ["org.kde.plasma.mediacontroller"]);

var dock = new Panel("org.kde.panel");
dock.location = "bottom";
dock.height = 32;
dock.lengthMode = "fit";
dock.alignment = "center";
dock.floating = true;
dock.hiding = "dodgewindows";
dock.opacity = "translucent";

var tasks = dock.addWidget("org.kde.plasma.icontasks");
tasks.currentConfigGroup = ["General"];
tasks.writeConfig("iconSpacing", 0);
