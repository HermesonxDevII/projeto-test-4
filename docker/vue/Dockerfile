# Utiliza a imagem base do NGINX
FROM nginx:stable-alpine

# Copia os arquivos estáticos do diretório 'dist' para o diretório padrão do NGINX
COPY dist/ /usr/share/nginx/html

# Copia o arquivo de configuração do NGINX para o diretório de configuração do NGINX
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

# Exponha a porta 80
EXPOSE 80

# Comando para rodar o NGINX
CMD ["nginx", "-g", "daemon off;"]
