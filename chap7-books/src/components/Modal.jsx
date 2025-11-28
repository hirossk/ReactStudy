import React from 'react';

export const Modal = ({ book, onPopdown }) => {
    // 背景スタイル
    const overlayStyle = {
        position: 'fixed',
        // 画面全体を覆い隠す
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        // 表示領域以外を半透明にする
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    };

    // モーダルのコンテンツスタイル
    const modalContentStyle = {
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '100%',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    };

    // 画像のスタイル
    const imageStyle = {
        width: '100%',
        height: 'auto',
        borderRadius: '8px',
        marginBottom: '20px',
    };

    // ボタンのスタイル
    const buttonStyle = {
        marginTop: '10px',
    };

    return (
        <div style={overlayStyle}>
            <div style={modalContentStyle}>
                <h2 style={{ marginTop: 0 }}>{book.title}</h2>
                <p style={{ color: '#444' }}>{book.summary}</p>
                <p style={{ marginTop: 12 }}><strong>著者:</strong> {book.author}</p>
                <p><strong>価格:</strong> ¥{book.price}</p>
                <button onClick={onPopdown} style={buttonStyle}>Close</button>
            </div>
        </div>
    );
};
