import './Login.css';
import { useNavigate } from 'react-router-dom';
import { useTransition } from 'react';

export const Login = () => {
    const navigate = useNavigate();
    const [isPending, startTransition] = useTransition();

    const handleHome = () => {
            navigate('/');
    };

    return (
        <div className="form-container">
            <h1>ログインForm</h1>
            <label className="form-label">
                ID:
                <input type="text" className="form-input" />
            </label>
            <label className="form-label">
                Password:
                <input type="password" className="form-input" />
            </label>
            <button type="submit" className="form-button">ログイン</button>
            <button type="button" className="form-button" onClick={handleHome}>トップへ戻る</button>
        </div>
    )
} 
