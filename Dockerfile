FROM nginx:alpine
COPY memory-game/ /usr/share/nginx/html/
EXPOSE 80
