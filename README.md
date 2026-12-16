# akad-web

The AKAD public site on GitHub Pages: https://noureldeen8647.github.io/akad-web/

| Path | What |
|---|---|
| `index.html`, `img/` | Landing page (Arabic / English, dark / light): what AKAD does, how it works, the kit, equipment, app screenshots (demo mode), download links |
| `app/` | The AKAD app built for the web (iPhone through Safari, any browser). **Generated** from `../akad-app` by `update-app.bat` - do not edit by hand |

## Update the app

1. In `akad-app`, merge the change into main.
2. Here: `update-app.bat`, then commit and push. Pages publishes in about a minute.

The web app talks to EMQX over secure WebSocket (wss, port 8084). Off on the web: controller setup,
always-on alerts, self-update (every push is the new version).

## iPhone

Open the link in Safari → Share → Add to Home Screen. It opens full screen with the AKAD icon.

Nothing secret is in this repo: the broker address is already public in the Android APK; logins are typed by the user.
