const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// Разрешаем подключение для Electron-приложений (CORS)
const io = new Server(server, {
    cors: { origin: "*" }
});

io.on('connection', (socket) => {
    console.log('Кто-то подключился к SWILL!');

    // Слушаем, когда кто-то отправляет сообщение
    socket.on('server-message', (data) => {
        // Рассылаем это сообщение ВШЕМ, кто сейчас в сети
        io.emit('client-message', data);
    });

    socket.on('disconnect', () => {
        console.log('Пользователь вышел из сети');
    });
});

// Хостинг сам назначит порт через process.env.PORT, либо включится 3000-й порт локально
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Сервер SWILL успешно запущен на порту ${PORT}`);
});