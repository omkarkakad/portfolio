const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post('/contact', async (req, res) => {
    const { name, email, message } = req.body;

    // Configure your email transport (use your real credentials)
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'kakadomkar03@gmail.com', // your Gmail address
            pass: 'hbfkdliyflbtkohz' // use an App Password, not your Gmail password!
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    let mailOptions = {
        from: email,
        to: 'kakadomkar03@gmail.com',
        subject: `Portfolio Contact Form: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.send('Message sent successfully!');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error sending message.');
    }
});

app.listen(3000, () => {
    console.log('Server started on http://localhost:3000');
});