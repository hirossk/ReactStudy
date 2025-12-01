const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// サンプルデータ（書籍）
const books = [
  {
    id: 1,
    title: 'JavaScript入門',
    summary: 'はじめてのJavaScriptを学ぶための入門書。基本文法とDOM操作をやさしく解説。',
    author: '田中 太郎',
    price: 2200
  },
  {
    id: 2,
    title: 'React実践ガイド',
    summary: 'Reactの基礎からフック、コンポーネント設計、状態管理まで実践的に学ぶ。',
    author: '鈴木 花子',
    price: 2800
  },
  {
    id: 3,
    title: 'Node.jsで作るWebサーバ',
    summary: 'Node.jsとExpressを使ってサーバーを構築する手順を丁寧に解説。',
    author: '山田 一郎',
    price: 2500
  }
];

app.get('/api/books', (req, res) => {
  res.json({ books });
});

app.get('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json({ book });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

// 郵便番号APIを呼び出すエンドポイント(後でつかう)
// app.get('/api/zipcode/:zipcode', async (req, res) => {
//   const zipcode = req.params.zipcode;
  
//   try {
//     // 郵便番号検索APIを呼び出し
//     const response = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${zipcode}`);
    
//     if (!response.ok) {
//       return res.status(response.status).json({ error: 'API request failed' });
//     }
    
//     const data = await response.json();
//     res.json(data);
//   } catch (error) {
//     console.error('Error calling zipcode API:', error);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// });
