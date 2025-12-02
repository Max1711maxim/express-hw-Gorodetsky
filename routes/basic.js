import express from 'express';

const router = express.Router();

router.get("/", (req, res) => {
  console.log(`${new Date().toString()} GET / запрос получен`);
  res.status(200).json({
    message: "200 OK",
  });
});

router.get("/status", (req, res) => {
  console.log(`${new Date().toString()} GET /status запрос получен`);

  res.status(200).json({
    status: "Сервер работает нормально",
  });
});

export default router;