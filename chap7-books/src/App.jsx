import { useState, useEffect } from 'react';
import { Card } from './components/Card'; // Cardコンポーネントをインポート
import { Modal } from './components/Modal'; // Modalコンポーネントをインポート

export const App = () => {
    const [books, setBooks] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // サーバーから書籍一覧を取得
    const fetchBooks = async () => {
        try {
            const res = await fetch('http://localhost:4000/api/books');
            if (!res.ok) throw new Error('Network response was not ok');
            const data = await res.json();
            setBooks(data.books || []);
        } catch (err) {
            console.error('Fetch books error:', err);
            setBooks([]);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const openModal = (book) => {
        setSelectedBook(book);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedBook(null);
        setIsModalOpen(false);
    };

    return (
        <div style={{ padding: 16 }}>
            <h1 style={{ textAlign: 'center' }}>書籍一覧</h1>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
                {books.map((b, i) => (
                    <Card key={b.id || i} book={b} onPopup={openModal} />
                ))}
            </div>

            {isModalOpen && selectedBook && (
                <Modal book={selectedBook} onPopdown={closeModal} />
            )}
        </div>
    );
};
