const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static('public')); // index.htmlをpublicフォルダに入れる場合

// 環境変数（Renderの設定画面で後で入力します）
const API_KEY = process.env.LASTFM_API_KEY;
const USERNAME = process.env.LASTFM_USERNAME;

app.get('/api/now-playing', async (req, res) => {
    try {
        const url = `http://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${USERNAME}&api_key=${API_KEY}&format=json&limit=1`;
        const response = await axios.get(url);
        
        const track = response.data.recenttracks.track[0];
        const isPlaying = track['@attr'] ? track['@attr'].nowplaying === 'true' : false;

        res.json({
            playing: isPlaying,
            title: track.name,
            artist: track.artist['#text'],
            image: track.image[3]['#text']
        });
    } catch (error) {
        res.status(500).json({ error: '音楽情報の取得に失敗しました' });
    }
});

// フロントエンドのHTMLを返す
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
