import React from 'react';
import { Head, Link } from '@inertiajs/react';

const BangunDatarCiri: React.FC = () => {
    return (
        <>
            <Head title="Ciri-ciri Bangun Datar" />
            <div className="bd-ciri-container">
                {/* Title */}
                <h2 className="bd-ciri-title">CIRI-CIRI<br />BANGUN DATAR</h2>
                {/* Pie chart */}
                <div className="bd-ciri-pie">
                    <div className="bd-ciri-pie-quarter bd-ciri-pie-1">
                        Bentuk rata<br />&amp; datar
                    </div>
                    <div className="bd-ciri-pie-quarter bd-ciri-pie-2">
                        Tidak memiliki<br />tinggi atau volume
                    </div>
                    <div className="bd-ciri-pie-quarter bd-ciri-pie-3">
                        Memiliki sisi<br />&amp; sudut<br />(kecuali lingkaran)
                    </div>
                    <div className="bd-ciri-pie-quarter bd-ciri-pie-4">
                        Dapat<br />dihitung luas<br />&amp; keliling
                    </div>
                </div>
                {/* Navigation buttons */}
                <div className="bd-navigation-row">
                    <Link href="/bangun-datar-intro" className="bd-nav-button bd-back-button">Kembali</Link>
                    <Link href="/pilihan-materi-quiz" className="bd-nav-button bd-next-button">Lanjut</Link>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .bd-ciri-container {
                    min-height: 100vh;
                    background: #fcfaef;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding-top: 32px;
                }
                .bd-ciri-title {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 2.3rem;
                    font-weight: 900;
                    color: #e39bb3;
                    text-align: center;
                    margin-bottom: 32px;
                    letter-spacing: 2px;
                    text-shadow: 2px 2px 6px #f0d3db;
                }
                .bd-ciri-pie {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    grid-template-rows: 1fr 1fr;
                    gap: 0;
                    width: 340px;
                    height: 340px;
                    border-radius: 50%;
                    overflow: hidden;
                    margin-bottom: 38px;
                    box-shadow: 0 4px 24px rgba(74,157,142,0.08);
                    background: #fff;
                }
                .bd-ciri-pie-quarter {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 1.18rem;
                    font-weight: 600;
                    text-align: center;
                    padding: 18px;
                    border: 2px solid #fff;
                }
                .bd-ciri-pie-1 {
                    background: #b7e3e3;
                    color: #222;
                }
                .bd-ciri-pie-2 {
                    background: #f7b7b7;
                    color: #222;
                }
                .bd-ciri-pie-3 {
                    background: #f7b7b7;
                    color: #222;
                }
                .bd-ciri-pie-4 {
                    background: #fcf7d7;
                    color: #222;
                }
                .bd-navigation-row {
                    width: 100%;
                    max-width: 340px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin: 0 auto 32px auto;
                }
                .bd-nav-button {
                    background: #a8d5ba;
                    color: #222;
                    font-weight: 700;
                    font-size: 1.15rem;
                    border-radius: 32px;
                    padding: 14px 38px;
                    text-decoration: none;
                    box-shadow: 0 6px 24px rgba(168,213,186,0.18);
                    border: none;
                    outline: none;
                    transition: background 0.2s, color 0.2s;
                    cursor: pointer;
                    display: inline-block;
                }
                .bd-nav-button:hover, .bd-nav-button:focus {
                    background: #95c7a7;
                    color: #222;
                }
                @media (max-width: 600px) {
                    .bd-ciri-title {
                        font-size: 1.3rem;
                        margin-bottom: 18px;
                    }
                    .bd-ciri-pie {
                        width: 98vw;
                        height: 98vw;
                        min-width: 180px;
                        min-height: 180px;
                        max-width: 98vw;
                        max-height: 98vw;
                    }
                    .bd-ciri-pie-quarter {
                        font-size: 0.95rem;
                        padding: 8px;
                    }
                    .bd-navigation-row {
                        max-width: 98vw;
                        margin-bottom: 18px;
                    }
                    .bd-nav-button {
                        font-size: 0.95rem;
                        padding: 10px 18px;
                        border-radius: 18px;
                    }
                }
                `
            }} />
        </>
    );
};

export default BangunDatarCiri;
