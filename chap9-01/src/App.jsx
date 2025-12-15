import { useState } from "react";

export const App = () => {
  const [userList, setUserList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  // カスタムフックの使用
  const onClickFetchUser = async () => {
    // ボタン押下時にローディングフラグon、エラーフラグoff
    setIsLoading(true);
    setIsError(false);

    try {
      // APIの実行
      const response = await fetch("http://localhost:3333/users");
      const result = await response.json();
      console.log(result);
      // 苗字と名前を結合するように変換
      const users = result.map((user) => ({
        id: user.id,
        name: `${user.lastname} ${user.firstname}`,
        age: user.age,
      }));
      // ユーザー一覧Stateを更新
      setUserList(users);
    } catch {
      // エラーの場合はエラーフラグをon
      setIsError(true);
    } finally {
      // 処理完了後はローディングフラグをoff
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button onClick={onClickFetchUser}>ユーザー取得</button>
      {/* エラーの場合はエラーメッセージを表示 */}
      {isError && <p style={{ color: "red" }}>エラーが発生しました</p>}
      {/* ローディング中は表示を切り替える */}{" "}
      {isLoading ? (
        <p>データ取得中です</p>
      ) : (
        userList.map((user) => (
          <p key={user.id}>{`${user.id}:${user.name}(${user.age} 歳)`}</p>
        ))
      )}
    </div>
  );
};
