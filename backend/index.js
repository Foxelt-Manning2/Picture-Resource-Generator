import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import axios from 'axios';

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL }));

app.get("/auth/dribbble",async (req, res) => {
    const url = "https://dribbble.com/oauth/authorize?"+
    new URLSearchParams({
        client_id: process.env.CLIENT_ID,
        redirect_uri: process.env.REDIRECT_URL,
        scope: "public"});
    
    res.redirect(url);
})

app.get("/auth/dribbble/callback", async (req, res) => {
    const { code } = req.query;

    try {
        const tokenRes = await axios.post(
            "https://dribbble.com/oauth/token",
            new URLSearchParams({
                client_id: process.env.CLIENT_ID,
                client_secret: process.env.CLIENT_SECRET,
                code,
                redirect_uri: process.env.REDIRECT_URL,
            }),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        const accessToken = tokenRes.data.access_token;
        res.redirect(`${process.env.FRONTEND_URL}dribbble?token=${accessToken}`);
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: error.message });
    }
})

app.get("/api/dribbble/user", async (req, res) => {
    const accessToken = req.headers.authorization?.split(" ")[1];

    try {
        const userRes = await axios.get("https://api.dribbble.com/v2/user", {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        res.json(userRes.data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }

});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});