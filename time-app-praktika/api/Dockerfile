# Используем официальный образ Node.js
FROM node:18-alpine

# Устанавливаем рабочую директорию внутри контейнера
WORKDIR /usr/src/app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
# sqlite3 требует python и g++ для сборки в Alpine, поэтому устанавливаем их временно
RUN apk add --no-cache python3 make g++ && \
    npm install && \
    apk del python3 make g++

# Копируем исходный код приложения
COPY . .

# Создаем директорию для файла базы данных и назначаем права
RUN mkdir -p /usr/src/app/data && chown -R node:node /usr/src/app/data

# Переключаемся на пользователя node для безопасности
USER node

# Открываем порт, который слушает приложение
EXPOSE 5555

# Команда для запуска приложения
CMD ["npm", "start"]