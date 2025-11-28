import React from 'react';
import { Head, Link } from '@inertiajs/react';

const BangunDatarIntro: React.FC = () => {
    return (
        <>
            <Head title="Apa Itu Bangun Datar?" />
            <div className="bd-intro-container">
                {/* Header */}
                <div className="bd-header">
                    <span className="bd-logo">GeoQuest</span>
                    <img src="/maskot.PNG" alt="Maskot kecil" className="pmq-maskot-small" />
                </div>
                {/* Main Card */}
                <div className="bd-card">
                    <h2 className="bd-title">APA ITU BANGUN DATAR?</h2>
                    <p className="bd-desc">
                        Bangun datar adalah objek geometri dua dimensi yang terdiri dari beberapa titik, garis, dan sudut. Bangun datar adalah bentuk dua dimensi yang tidak memiliki tinggi dan ketebalan.
                    </p>
                    <div className="bd-pencil" />
                </div>
                {/* Navigation buttons */}
                <div className="bd-navigation-row">
                    <Link href="/home" className="bd-nav-button bd-back-button">Kembali</Link>
                    <Link href="/bangun-datar-ciri" className="bd-nav-button bd-next-button">Lanjut</Link>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .bd-intro-container {
                    min-height: 100vh;
                    background: #fcfaef;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding-top: 32px;
                }
                .bd-header {
                    display: flex;
                    align-items: center;
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-weight: 900;
                    font-size: 2.2rem;
                    margin-bottom: 32px;
                    margin-left: 24px;
                    width: 100%;
                    max-width: 900px;
                }
                .bd-logo {
                    color: #222;
                    font-size: 2.2rem;
                    font-weight: 900;
                    letter-spacing: -1px;
                }
                .bd-logo-icon {
                    margin-left: 12px;
                    font-size: 2.2rem;
                    vertical-align: middle;
                }
                .bd-card {
                    background: #fff;
                    border-radius: 28px;
                    border: 8px solid #8bb7b1;
                    box-shadow: 0 4px 24px rgba(74,157,142,0.08);
                    padding: 38px 38px 38px 38px;
                    max-width: 540px;
                    width: 100%;
                    position: relative;
                    margin-top: 16px;
                    margin-bottom: 32px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .bd-title {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 2.1rem;
                    font-weight: 900;
                    color: #e39bb3;
                    text-align: center;
                    margin-bottom: 22px;
                    letter-spacing: 2px;
                    text-shadow: 2px 2px 6px #f0d3db;
                }
                .bd-desc {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    font-size: 1.18rem;
                    color: #222;
                    text-align: center;
                    margin-bottom: 0;
                    line-height: 1.7;
                }
                .bd-pencil {
                    position: absolute;
                    right: -32px;
                    bottom: -32px;
                    width: 70px;
                    height: 70px;
                    background: none;
                }
                .bd-pencil::before {
                    content: '';
                    display: block;
                    position: absolute;
                    left: 10px;
                    top: 18px;
                    width: 40px;
                    height: 12px;
                    background: #ffd966;
                    border-radius: 6px;
                    border: 2px solid #e39bb3;
                    transform: rotate(25deg);
                }
                .bd-pencil::after {
                    content: '';
                    display: block;
                    position: absolute;
                    left: 46px;
                    top: 26px;
                    width: 14px;
                    height: 12px;
                    background: #fff;
                    border-radius: 4px;
                    border: 2px solid #222;
                    transform: rotate(25deg);
                }
                .bd-navigation-row {
                    width: 100%;
                    max-width: 540px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin: 0 auto 32px auto;
                }
                .bd-nav-button {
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
                    display: inline-block;
                }
                .bd-nav-button:hover, .bd-nav-button:focus {
                    background: #95c7a7;
                    color: #222;
                }
                @media (max-width: 600px) {
                    .bd-header {
                        font-size: 1.3rem;
                        margin-left: 0;
                        justify-content: center;
                    }
                    .bd-card {
                        padding: 22px 12px 32px 12px;
                        border-radius: 18px;
                        border-width: 5px;
                        max-width: 98vw;
                    }
                    .bd-title {
                        font-size: 1.2rem;
                        margin-bottom: 14px;
                    }
                    .bd-desc {
                        font-size: 1rem;
                    }
                    .bd-pencil {
                        width: 38px;
                        height: 38px;
                        right: -14px;
                        bottom: -14px;
                    }
                    .bd-pencil::before {
                        width: 22px;
                        height: 7px;
                        left: 4px;
                        top: 8px;
                        border-radius: 3px;
                        border-width: 1px;
                    }
                    .bd-pencil::after {
                        width: 8px;
                        height: 7px;
                        left: 24px;
                        top: 12px;
                        border-radius: 2px;
                        border-width: 1px;
                    }
                    .bd-navigation-row {
                        max-width: 98vw;
                        margin-bottom: 18px;
                    }
                    .bd-nav-button {
                        font-size: 1rem;
                        padding: 12px 24px;
                        border-radius: 18px;
                    }
                }
                .pmq-maskot-small {
                    width: 30px; /* Smaller size */
                    height: auto;
                    margin-left: 8px; /* Space between title and image */
                    vertical-align: middle; /* Align with text */
                }
                `
            }} />
        </>
    );
};

export default BangunDatarIntro;
