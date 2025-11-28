import React from 'react';
import { Head, Link } from '@inertiajs/react';

const MateriJajarGenjang: React.FC = () => {
    return (
        <>
            <Head title="Materi Jajar Genjang - GeoQuest" />
            <div className="materi-container">
                {/* Header */}
                <div className="materi-header">
                    <span className="materi-logo">GeoQuest</span>
                    <img src="/maskot.PNG" alt="Maskot kecil" className="materi-maskot-small" />
                </div>
                {/* Title */}
                <h1 className="materi-title">Materi Jajar Genjang</h1>
                {/* Shape Illustration */}
                <div className="materi-shape">
                    <div className="jajar-genjang-illustration"></div>
                </div>
                {/* Description */}
                <div className="materi-description">
                    <p>Jajar genjang adalah bangun datar yang memiliki dua pasang sisi sejajar dan sama panjang.</p>
                    <p><strong>Rumus Luas:</strong> L = a × t</p>
                    <p><strong>Rumus Keliling:</strong> K = 2 × (a + b)</p>
                    <p>Dimana a adalah alas, t adalah tinggi, b adalah sisi lainnya.</p>
                </div>
                {/* Navigation */}
                <div className="materi-navigation">
                    <Link href="/materi-trapesium" className="materi-nav-button">Kembali</Link>
                    <Link href="/materi-belah-ketupat" className="materi-nav-button">Lanjut</Link>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .materi-container {
                    min-height: 100vh;
                    background: white;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 32px;
                }
                .materi-header {
                    display: flex;
                    align-items: center;
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-weight: 900;
                    font-size: 2.2rem;
                    margin-bottom: 32px;
                }
                .materi-logo {
                    color: #222;
                    font-size: 2.2rem;
                    font-weight: 900;
                    letter-spacing: -1px;
                }
                .materi-maskot-small {
                    width: 50px;
                    height: auto;
                    margin-left: 12px;
                    vertical-align: middle;
                }
                .materi-title {
                    font-family: 'Luckiest Guy', cursive;
                    font-size: 2.5rem;
                    color: #e39bb3;
                    margin-bottom: 32px;
                    text-align: center;
                    text-shadow: 2px 2px 4px rgba(227, 155, 179, 0.3);
                }
                .materi-shape {
                    display: flex;
                    justify-content: center;
                    margin-bottom: 32px;
                }
                .jajar-genjang-illustration {
                    width: 140px;
                    height: 80px;
                    background: transparent;
                    border: 8px solid black;
                    border-radius: 0;
                    transform: skew(-20deg);
                }
                .materi-description {
                    max-width: 600px;
                    text-align: center;
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 1.2rem;
                    color: #222;
                    line-height: 1.6;
                    margin-bottom: 32px;
                }
                .materi-description p {
                    margin-bottom: 16px;
                }
                .materi-navigation {
                    display: flex;
                    gap: 20px;
                }
                .materi-nav-button {
                    background: #a8d5ba;
                    color: #222;
                    font-weight: 700;
                    font-size: 1.25rem;
                    border-radius: 32px;
                    padding: 18px 48px;
                    text-decoration: none;
                    box-shadow: 0 6px 24px rgba(168,213,186,0.18);
                    border: none;
                    outline: none;
                    transition: background 0.2s, color 0.2s;
                    cursor: pointer;
                }
                .materi-nav-button:hover, .materi-nav-button:focus {
                    background: #95c7a7;
                    color: #222;
                }
                `
            }} />
        </>
    );
};

export default MateriJajarGenjang;
