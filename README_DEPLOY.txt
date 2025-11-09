
Cómo desplegar en GitHub Pages (rápido):
1) Creá un repo nuevo llamado EL_MOTIVO_PWA_ONEDRIVE
2) Subí estos 4 archivos (index.html, manifest.webmanifest, service-worker.js, icon-256.png) + este README
3) En Settings → Pages, Source = Deploy from a branch, Branch = main (/ root)
4) Tu URL será: https://TU_USUARIO.github.io/EL_MOTIVO_PWA_ONEDRIVE/
5) Entrá con Safari en iPhone → Compartir → Agregar a pantalla de inicio

OneDrive: en index.html buscá MSAL_CLIENT_ID y reemplazá por tu Application (client) ID.
En Azure Portal (entra.microsoft.com) registrá una app:
- Redirect URI (SPA): https://TU_USUARIO.github.io/EL_MOTIVO_PWA_ONEDRIVE/
- Permisos: Files.ReadWrite.AppFolder + offline_access (delegados). Grant admin si te lo pide.
