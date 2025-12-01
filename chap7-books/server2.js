// 簡易プロキシサーバー (教育用コメント付き)
// 目的: ブラウザからのリクエストを別ホストへ転送（プロキシ）するための簡単な Express サーバーです。
// 注意: コメントは学習用で多めに入れていますが、コードの動作は変更していません。

const express = require('express');
const cors = require('cors');

// Express アプリケーションを作成します。
const app = express();

// CORS を有効にします。ブラウザからの別オリジン（ポート違いを含む）リクエストを許可するために必要です。
// 実運用では許可するオリジンを限定する等の追加設定を検討してください。
app.use(cors());

// JSON ボディをパースするミドルウェア。
// `express.json()` を使うことで `req.body` にパース済みのオブジェクトが入ります。
app.use(express.json());

// サーバーが待ち受けるポート番号。必要なら環境変数に置き換えられます（例: process.env.PORT）。
const PORT = 4000;

// 全てのパス・メソッドを受け取るハンドラ。
// `app.all('/*', ...)` は GET/POST/PUT/DELETE 等すべての HTTP メソッドにマッチします。
// ここでは受け取ったリクエストを別ホストへ転送（プロキシ）しています。
app.all('/*', async (req, res) => {
    // 実際にリクエストを送る宛先ホスト名。
    // ここでは例として `ramen-api.dev` を使っています。実際の API ドメインに置き換えてください。
    const host = 'ramen-api.dev';

    // 元のリクエストのパス（クエリ含む）を保ったまま、転送先のフル URL を組み立てます。
    const targetUrl = `https://${host}${req.url}`;

    // デバッグ用ログ。どの URL にプロキシしているかを確認できます。
    console.log('Proxy request to:', targetUrl);

    try {
        // Node.js のグローバル fetch を使用して転送先にリクエストを送ります。
        // Node 18+ では fetch が組み込みですが、古い Node を使っている場合は `node-fetch` 等を使う必要があります。
        const response = await fetch(targetUrl, {
            // 元のリクエストと同じ HTTP メソッドを使います（GET/POST など）。
            method: req.method,

            // ヘッダーの扱い:
            // - `req.headers` をスプレッドでコピーしていますが、ブラウザ側の `host` ヘッダー等は転送先に合わせて上書きしています。
            // - 必要に応じて特定のヘッダー（認証トークン等）を追加・削除してください。
            headers: {
                ...req.headers,
                'Host': host,
            },

            // body の扱い:
            // - GET や HEAD リクエストには body を送ってはいけないため null にしています。
            // - それ以外は `express.json()` によってパースされた `req.body` を JSON 文字列化して渡します。
            // - 注意: もし転送先が `application/x-www-form-urlencoded` 等を期待する場合は
            //   ここを変更する必要があります。
            body: ['GET', 'HEAD'].includes(req.method) ? null : JSON.stringify(req.body)
        });

        // レスポンスの本文をテキストで受け取ります。
        // API が JSON を返す場合は `response.json()` にしてオブジェクトとして扱うこともできますが、
        // ここでは元のレスポンスをそのままクライアントへ返すために `text()` を使っています。
        const data = await response.text();

        // 転送先からのステータスコードをそのままクライアントに返します。
        res.status(response.status).send(data);

    } catch (err) {
        // エラーハンドリング: ネットワークエラーや転送先の fetch が失敗した場合にここへ入ります。
        // 学習ポイント: 実運用ではエラー内容をそのまま返さないなどの配慮が必要です。
        console.error('プロキシエラー:', err.message);
        res.status(500).send('プロキシリクエストに失敗しました');
    }
});

// サーバーを起動して指定ポートで待ち受けます。
// 開発中は `node server2.js` または `nodemon server2.js` で起動してください。
app.listen(PORT, () => {
    console.log(`Server running on PORT:${PORT}`);
});