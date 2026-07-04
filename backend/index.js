import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import axios from 'axios';

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL }));

app.get("/auth/dribbble",async (req, res) => {
    const url = "https://dribbble.com/oauth/authorize?" + new URLSearchParams({
        client_id: process.env.CLIENT_ID,
        redirect_uri: process.env.REDIRECT_URL,
        scope: "public"
    }).toString();
    
    res.redirect(url);
})

app.get("/auth/dribbble/callback", async (req, res) => {
    const code = typeof req.query.code === 'string' ? req.query.code : '';
    const error = typeof req.query.error === 'string' ? req.query.error : '';
    const errorDescription = typeof req.query.error_description === 'string' ? req.query.error_description : '';

    if (error) {
        console.error('Dribbble OAuth callback returned an authorization error:', { error, errorDescription });
        return res.status(400).json({
            error,
            error_description: errorDescription || 'Dribbble rejected the authorization request.',
        });
    }

    if (!code) {
        return res.status(400).json({
            error: 'missing_code',
            error_description: 'Dribbble did not return an authorization code.',
        });
    }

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
        res.redirect(`${process.env.FRONTEND_URL}/dribbble?token=${accessToken}`);
    } catch (error) {
        console.error('Dribbble OAuth callback failed:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data?.error || error.message,
            error_description: error.response?.data?.error_description || error.response?.data || null,
        });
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

app.get('/api/dribbble/search', async (req, res) => {
    const accessToken = req.headers.authorization?.split(' ')[1];
    const query = String(req.query.query || '').trim().toLowerCase();

    try {
        const shotsRes = await axios.get('https://api.dribbble.com/v2/shots?per_page=100&sort=recent', {
            headers: accessToken
                ? {
                    Authorization: `Bearer ${accessToken}`,
                }
                : undefined,
        });

        const shots = Array.isArray(shotsRes.data) ? shotsRes.data : [];

        const matches = !query
            ? shots
            : shots.filter((shot) => {
                const title = String(shot?.title || '').toLowerCase();
                const description = String(shot?.description || '').replace(/<[^>]*>/g, ' ').toLowerCase();
                const tags = Array.isArray(shot?.tags) ? shot.tags.map((tag) => String(tag).toLowerCase()) : [];

                return title.includes(query) || description.includes(query) || tags.some((tag) => tag.includes(query));
            });

        const results = matches.length > 0 ? matches : shots;

        res.json({
            query,
            count: results.length,
            matchedCount: matches.length,
            data: results.map((shot) => ({
                id: shot.id,
                title: shot.title,
                description: shot.description,
                image: shot?.images?.hidpi || shot?.images?.normal || shot?.images?.teaser || shot?.images?.small || null,
                url: shot.html_url,
                tags: shot.tags || [],
                source: 'dribbble'
            }))
        });
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: error.message });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});