import express from 'express';
import routes from "./routes/basic.js"

const app = express();

const PORT = 3000;

app.use(express.json());

app.use('/', routes);

app.use((req, res) => {
    console.log(`404 Маршрут не найден: ${req.method} ${req.url}`);
    res.status(404).json({
        error: "Страница не найдена"
    })
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`); 
});