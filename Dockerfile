# mud.demant.app. Only the game itself is served: no handover, no originals, no tools.
FROM nginx:alpine
COPY hosting/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html manifest.webmanifest *.js *.css /usr/share/nginx/html/
COPY icons /usr/share/nginx/html/icons
COPY scenes /usr/share/nginx/html/scenes
COPY fonts /usr/share/nginx/html/fonts
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -qO /dev/null http://127.0.0.1/ || exit 1
