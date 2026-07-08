FROM nginx:1.27-alpine
COPY apps/conduit-web/nginx.conf /etc/nginx/conf.d/default.conf
COPY apps/conduit-web/public /usr/share/nginx/html
EXPOSE 80
