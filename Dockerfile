# Define a imagem base do Node.js. A versão 'alpine' é usada por ser leve.
FROM node:18-alpine

# Define o diretório de trabalho dentro do container.
WORKDIR /usr/src/app

# Copia os arquivos de definição de pacotes. O '*' garante que tanto
# package.json quanto package-lock.json (se existir) sejam copiados.
COPY package*.json ./

# Instala as dependências do projeto.
# Este passo é separado da cópia do código-fonte para aproveitar o cache do Docker.
# As dependências só serão reinstaladas se o package.json for alterado.
RUN npm install

# Copia o restante do código-fonte da aplicação para o diretório de trabalho.
COPY . .

# Define o comando padrão que será executado quando o container iniciar.
# 'npm start' executa o script definido no package.json.
CMD [ "npm", "start" ]