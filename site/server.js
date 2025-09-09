const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Rota para enviar e-mail
app.post("/send-email", async (req, res) => {
  const { latitude, longitude } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "SEU_EMAIL@gmail.com",
        pass: "SUA_SENHA_DE_APP", // Gere senha de app no Gmail
      },
    });

    await transporter.sendMail({
      from: '"Alerta do Site" <SEU_EMAIL@gmail.com>',
      to: "ataboyhacker@hotmail.com",
      subject: "Alguém entrou no seu site",
      text: `Quem leu o QR Code está nesse local: Latitude: ${latitude}, Longitude: ${longitude}`,
    });

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
