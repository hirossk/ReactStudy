# React 実践課題：ユーザー情報取得アプリ

**所要時間：** 90分  
**難易度：** 初級〜中級

---

## 🎯 この課題で学ぶこと

1. **カスタムフック** - API処理を再利用可能にする
2. **React Router** - ページ遷移の実装
3. **useTransition** - スムーズな画面切り替え

---

## 📋 完成イメージ

```
トップページ
    ↓ ボタンクリック
ログインページ
    ↓ ボタンクリック
プロフィールページ
```

各ページでURLが変わり、ブラウザの「戻る」ボタンも使えるようになります。

---

## 🛠️ 準備（10分）

### 1. プロジェクトを作成

ターミナルで以下を実行：

```bash
npx create-react-app user-list-app
cd user-list-app
npm install react-router-dom
```

### 2. APIサーバーを準備

**別のターミナルを開いて**以下を実行：

```bash
mkdir react-api-server
cd react-api-server
npm init -y
npm install express cors
```

### 3. サーバーファイルを作成

`server.js` というファイルを作り、以下をコピー：

```javascript
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const users = [
  { id: 1, firstname: "Alice", lastname: "Johnson", age: 25 },
  { id: 2, firstname: "Bob", lastname: "Brown", age: 30 },
  { id: 3, firstname: "Charlie", lastname: "Wilson", age: 35 }
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.listen(3333, () => {
  console.log('サーバー起動: http://localhost:3333');
});
```

### 4. サーバーを起動

```bash
node server.js
```

**確認：** `サーバー起動: http://localhost:3333` と表示されればOK

---

## 📝 Step 1：カスタムフックを作る（20分）

### やること

API通信の処理を別ファイルにまとめて、どこからでも使えるようにします。

### 1-1. フォルダとファイルを作成

プロジェクトの `src` フォルダの中に以下の構造を作ります：

```
src/
  └── hooks/
      └── useFetchUsers.js
```

### 1-2. useFetchUsers.js を作成

以下をコピーして保存：

```javascript
import { useState } from "react";

export const useFetchUsers = () => {
  // ユーザー情報を保存する場所
  const [userList, setUserList] = useState([]);
  
  // 読み込み中かどうか
  const [isLoading, setIsLoading] = useState(false);
  
  // エラーが起きたかどうか
  const [isError, setIsError] = useState(false);

  // データを取得する関数
  const onClickFetchUser = async () => {
    setIsLoading(true);  // 読み込み開始
    setIsError(false);   // エラーをリセット
    
    try {
      // APIからデータを取得
      const response = await fetch("http://localhost:3333/users");
      const data = await response.json();
      setUserList(data);  // 取得したデータを保存
    } catch (error) {
      console.error("エラー:", error);
      setIsError(true);  // エラーフラグを立てる
    } finally {
      setIsLoading(false);  // 読み込み終了
    }
  };

  // 他のファイルから使えるように返す
  return { userList, isLoading, isError, onClickFetchUser };
};
```

**📖 解説：**
- `useState` でデータを管理する場所を3つ作成
- `onClickFetchUser` でAPIからデータを取得
- `try-catch-finally` でエラーにも対応
- 最後に `return` で必要なものを返す

### 1-3. App.jsx を修正

`src/App.jsx` を以下に書き換え：

```javascript
import { useFetchUsers } from "./hooks/useFetchUsers";

function App() {
  // カスタムフックから必要なものを受け取る
  const { userList, isLoading, isError, onClickFetchUser } = useFetchUsers();

  return (
    <div style={{ padding: "20px" }}>
      <h1>ユーザー一覧</h1>
      
      {/* ボタンを押すとデータ取得 */}
      <button onClick={onClickFetchUser}>
        データを取得
      </button>

      {/* 読み込み中の表示 */}
      {isLoading && <p style={{ color: "blue" }}>読み込み中...</p>}
      
      {/* エラー時の表示 */}
      {isError && <p style={{ color: "red" }}>エラーが発生しました</p>}

      {/* ユーザーリストを表示 */}
      <ul>
        {userList.map((user) => (
          <li key={user.id}>
            {user.lastname} {user.firstname} ({user.age}才)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

### ✅ 動作確認

1. サーバーが起動しているか確認（別ターミナルで `node server.js`）
2. Reactアプリを起動：`npm start`
3. ブラウザで「データを取得」ボタンを押す
4. ユーザーリストが表示されたら成功！

---

## 📝 Step 2：ページを増やす（20分）

### やること

トップ、ログイン、プロフィールの3つのページを作り、切り替えられるようにします。

### 2-1. index.js を修正

`src/index.js` を以下に変更：

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```

**📖 解説：**
- `BrowserRouter` でアプリ全体を囲むとページ遷移機能が使える

### 2-2. フォルダとファイルを作成

以下の構造を作ります：

```
src/
  ├── routes/
  │   └── AppRoutes.jsx
  └── pages/
      ├── Top.jsx
      ├── Login.jsx
      └── Profile.jsx
```

### 2-3. AppRoutes.jsx を作成

`src/routes/AppRoutes.jsx` に以下をコピー：

```javascript
import { Routes, Route } from "react-router-dom";
import Top from "../pages/Top";
import Login from "../pages/Login";
import Profile from "../pages/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Top />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default AppRoutes;
```

**📖 解説：**
- `path="/"` → トップページ
- `path="/login"` → ログインページ
- `path="/profile"` → プロフィールページ

### 2-4. Top.jsx を作成

`src/pages/Top.jsx` に以下をコピー：

```javascript
import { Link } from "react-router-dom";

function Top() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>トップページ</h1>
      <p>ようこそ！</p>
      <Link to="/login">
        <button>ログインページへ</button>
      </Link>
    </div>
  );
}

export default Top;
```

**📖 解説：**
- `Link to="/login"` でログインページに移動するリンクを作成

### 2-5. Login.jsx を作成

`src/pages/Login.jsx` に以下をコピー：

```javascript
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>ログインページ</h1>
      <p>ログイン処理（ダミー）</p>
      
      <button onClick={() => navigate("/profile")}>
        プロフィール確認
      </button>
      
      <button onClick={() => navigate("/")} style={{ marginLeft: "10px" }}>
        トップに戻る
      </button>
    </div>
  );
}

export default Login;
```

**📖 解説：**
- `useNavigate()` でページ移動の関数を取得
- `navigate("/profile")` でプロフィールページに移動

### 2-6. Profile.jsx を作成

`src/pages/Profile.jsx` に以下をコピー：

```javascript
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const userProfile = {
    name: "山田太郎",
    age: 28,
    location: "北海道札幌市",
    hobby: "プログラミング"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>プロフィール</h1>
      <p>名前: {userProfile.name}</p>
      <p>年齢: {userProfile.age}</p>
      <p>住所: {userProfile.location}</p>
      <p>趣味: {userProfile.hobby}</p>
      
      <button onClick={() => navigate(-1)}>
        戻る
      </button>
    </div>
  );
}

export default Profile;
```

**📖 解説：**
- `navigate(-1)` で1つ前のページに戻る（ブラウザの「戻る」と同じ）

### 2-7. App.jsx を修正

`src/App.jsx` を以下に書き換え：

```javascript
import AppRoutes from "./routes/AppRoutes";

function App() {
  return <AppRoutes />;
}

export default App;
```

### ✅ 動作確認

1. ブラウザで `http://localhost:3000` を開く
2. 「ログインページへ」ボタンを押す
3. URLが `http://localhost:3000/login` に変わる
4. 各ページのボタンでページが切り替わる
5. ブラウザの「戻る」ボタンも使える

---

## 📝 Step 3：スムーズな遷移を追加（25分）

### やること

ページ切り替え時に「読み込み中...」を表示して、滑らかに見せます。

### 3-1. Login.jsx を改良

`src/pages/Login.jsx` を以下に書き換え：

```javascript
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [isPending, setIsPending] = useState(false);

  const handleHome = () => {
    navigate("/");
  };

  const handleProfile = () => {
    setIsPending(true);  // 読み込み開始
    
    // 1秒後に画面遷移
    setTimeout(() => {
      navigate("/profile");
      setIsPending(false);  // 読み込み終了
    }, 1000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>ログインページ</h1>
      
      {/* 読み込み中の表示 */}
      {isPending && (
        <p style={{ color: "blue", fontSize: "1.2rem" }}>
          ⏳ ページを読み込み中...
        </p>
      )}
      
      <button onClick={handleProfile} disabled={isPending}>
        プロフィール確認
      </button>
      
      <button 
        onClick={handleHome} 
        disabled={isPending} 
        style={{ marginLeft: "10px" }}
      >
        トップに戻る
      </button>
    </div>
  );
}

export default Login;
```

**📖 解説：**
- `useTransition()` でページ遷移を滑らかにする
- `isPending` が `true` のとき「読み込み中...」を表示
- `disabled={isPending}` でボタンの二重クリックを防止
- `startTransition()` で囲むと、遷移中も画面が固まらない

### ✅ 動作確認

1. ログインページでボタンを押す
2. 一瞬「⏳ ページを読み込み中...」が表示される
3. スムーズに次のページに切り替わる

---

## 🎉 完成チェックリスト

すべてにチェックが入ればOK！

- [ ] APIサーバーが起動している（`node server.js`）
- [ ] Reactアプリが起動している（`npm start`）
- [ ] トップページが表示される
- [ ] ログインページに移動できる
- [ ] プロフィールページに移動できる
- [ ] URLが自動で変わる
- [ ] ブラウザの「戻る」ボタンが使える
- [ ] ページ遷移時に「読み込み中...」が表示される

---

## 🤔 困ったときは

### サーバーが起動しない

```bash
# expressとcorsがインストールされているか確認
npm list express cors

# なければインストール
npm install express cors

# サーバー起動
node server.js
```

### "Cannot find module 'react-router-dom'" エラー

```bash
npm install react-router-dom
```

### API通信ができない

1. サーバーが起動しているか確認
2. ブラウザで `http://localhost:3333/users` を直接開く
3. ユーザーデータが表示されればサーバーはOK
4. 表示されなければサーバーを再起動

### ページが真っ白

1. ブラウザの開発者ツールを開く（F12キー）
2. Console タブでエラーを確認
3. エラーメッセージを先生に見せる

---

## 💡 このアプリの仕組み

```
┌─────────────────┐
│  カスタムフック  │ ← API通信処理をまとめる
│ useFetchUsers   │
└─────────────────┘
         ↓
┌─────────────────┐
│   React Router  │ ← ページ遷移を管理
│   AppRoutes     │
└─────────────────┘
         ↓
┌─────────────────┐
│  各ページ        │ ← Top, Login, Profile
│  useTransition  │ ← スムーズな遷移
└─────────────────┘
```

---

## 📚 復習ポイント

### カスタムフックとは？

- 同じ処理を何度も書かなくて済む
- `use` で始まる名前にする
- 他のコンポーネントから呼び出せる

### React Routerとは？

- URLでページを切り替える
- `BrowserRouter` でアプリ全体を囲む
- `Routes` と `Route` でページを定義

### useTransitionとは？

- ページ遷移を滑らかにする
- 読み込み中の状態を管理できる
- ユーザー体験が向上する

---

**お疲れさまでした！わからないことがあれば質問してください。**