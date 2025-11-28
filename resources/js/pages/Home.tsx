import React from 'react';
import { Head, Link } from '@inertiajs/react';



const Home: React.FC = () => {
    console.log('Home component loaded'); // Debug message
    return (
        <>
            <Head title="GeoQuest - Home" />
            <div className="about-container">
                {/* Header pink */}
                <div className="header">
                    <div className="logo-container">
                        <h1 className="logo-text">GeoQuest</h1>
                        <div className="logo-icon-wrapper">
                            <div className="logo-glow"></div>
                        </div>
                    </div>
                </div>
                {/* Main content */}
                <div className="main-content">
                    <div className="left-content">
                        <h2 className="tagline">
                            <span style={{ color: '#e39bb3', fontWeight: 700 }}>fun. interactive. effective.</span>
                        </h2>
                        <p className="description">
                            Materi yang sederhana dan quiz yang interaktif membuat siswa mendapat poin setelah menyelesaikan level-level soal, sehingga pembelajaran jadi lebih menyenangkan sekaligus membantu memahami matematika dasar dengan cara yang seru dan praktis setiap hari.
                        </p>
                    </div>
                    <div className="right-content">
                        <div className="illustration">
                            <div className="main-background">
                                <div className="bg-pattern"></div>
                                <div className="bg-gradient"></div>
                            </div>
                            <div className="person">
                                <div className="person-head">
                                    <div className="person-face">
                                        <div className="person-eyes">
                                            <div className="person-eye left"></div>
                                            <div className="person-eye right"></div>
                                        </div>
                                        <div className="person-mouth"></div>
                                    </div>
                                    <div className="person-hair"></div>
                                </div>
                                <div className="person-body">
                                    <div className="shirt-pattern"></div>
                                </div>
                                <div className="person-arm-left"></div>
                                <div className="person-arm-right"></div>
                                <div className="person-leg-left"></div>
                                <div className="person-leg-right"></div>
                                <div className="person-foot-left"></div>
                                <div className="person-foot-right"></div>
                            </div>
                            <div className="shape-bubble bubble-1">
                                <div className="speech-tail"></div>
                                <div className="mini-shape shocked-square">
                                    <div className="shape-eyes">
                                        <div className="shape-eye shocked"></div>
                                        <div className="shape-eye shocked"></div>
                                    </div>
                                    <div className="shape-mouth shocked-mouth"></div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-2">
                                <div className="speech-tail"></div>
                                <div className="mini-shape angry-square">
                                    <div className="shape-eyes">
                                        <div className="shape-eye angry"></div>
                                        <div className="shape-eye angry"></div>
                                    </div>
                                    <div className="shape-mouth angry-mouth"></div>
                                    <div className="shape-blush left"></div>
                                    <div className="shape-blush right"></div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-3">
                                <div className="speech-tail"></div>
                                <div className="mini-shape happy-circle">
                                    <div className="shape-eyes">
                                        <div className="shape-eye happy"></div>
                                        <div className="shape-eye happy"></div>
                                    </div>
                                    <div className="shape-mouth happy-mouth"></div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-4">
                                <div className="speech-tail"></div>
                                <div className="mini-shape sleepy-rect">
                                    <div className="shape-eyes">
                                        <div className="shape-eye sleepy"></div>
                                        <div className="shape-eye sleepy"></div>
                                    </div>
                                    <div className="shape-mouth sleepy-mouth"></div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-5">
                                <div className="speech-tail"></div>
                                <div className="mini-shape excited-triangle">
                                    <div className="shape-eyes triangle-eyes">
                                        <div className="shape-eye excited"></div>
                                        <div className="shape-eye excited"></div>
                                    </div>
                                    <div className="shape-mouth excited-mouth"></div>
                                    <div className="mini-arms">
                                        <div className="mini-arm left"></div>
                                        <div className="mini-arm right"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-6">
                                <div className="speech-tail"></div>
                                <div className="mini-shape calm-square">
                                    <div className="shape-eyes">
                                        <div className="shape-eye calm"></div>
                                        <div className="shape-eye calm"></div>
                                    </div>
                                    <div className="shape-mouth calm-mouth"></div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-7">
                                <div className="speech-tail"></div>
                                <div className="mini-shape worried-rect">
                                    <div className="shape-eyes">
                                        <div className="shape-eye worried"></div>
                                        <div className="shape-eye worried"></div>
                                    </div>
                                    <div className="shape-mouth worried-mouth"></div>
                                </div>
                            </div>
                            <div className="shape-bubble bubble-8">
                                <div className="speech-tail"></div>
                                <div className="mini-shape reading-square">
                                    <div className="mini-book">
                                        <div className="book-pages"></div>
                                    </div>
                                    <div className="shape-eyes">
                                        <div className="shape-eye focused"></div>
                                        <div className="shape-eye focused"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="floating-decorations">
                                <div className="decoration star star-1">⭐</div>
                                <div className="decoration star star-2">✨</div>
                                <div className="decoration heart">💖</div>
                                <div className="decoration book-emoji">📚</div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Navigation buttons */}
                <div className="navigation-buttons-fixed">
                    <Link href="/about" className="nav-button-fixed back-button-fixed">
                        Kembali
                    </Link>
                    <Link href="/bangun-datar-intro" className="nav-button-fixed next-button-fixed">
                        Lanjut
                    </Link>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Figtree', 'Arial', sans-serif;
                    overflow-x: hidden;
                }
                .about-container {
                    width: 100vw;
                    min-height: 100vh;
                    background: linear-gradient(to bottom, #e39bb3 0%, #e39bb3 15%, #f8f8f8 15%, #f8f8f8 100%);
                    position: relative;
                    padding: 0;
                }
                .header {
                    position: absolute;
                    top: 20px;
                    left: 60px;
                    transform: none;
                    z-index: 10;
                }
                .logo-container {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    justify-content: flex-start;
                }
                .logo-text {
                    font-size: 3rem;
                    font-weight: 900;
                    color: white;
                    margin: 0;
                    letter-spacing: -1px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
                }
                .logo-icon-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .logo-glow {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 80px;
                    height: 80px;
                    background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%);
                    border-radius: 50%;
                    animation: logoGlow 2s ease-in-out infinite alternate;
                    z-index: 1;
                }
                @keyframes logoFloat {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-5px) rotate(3deg); }
                }
                @keyframes logoGlow {
                    0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.4; }
                    100% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.2; }
                }
                .main-content {
                    display: flex;
                    align-items: flex-start;
                    justify-content: flex-start;
                    min-height: 100vh;
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 120px 60px 60px;
                }
                .left-content {
                    flex: 0 0 500px;
                    max-width: 500px;
                    padding-right: 100px;
                    z-index: 2;
                }
                .tagline {
                    font-size: 3.5rem;
                    font-weight: 700;
                    color: #e39bb3;
                    margin-bottom: 50px;
                    line-height: 1.1;
                    letter-spacing: -1px;
                    position: relative;
                    z-index: 2;
                }
                .description {
                    font-size: 1.1rem;
                    line-height: 1.8;
                    color: #2d2d2d;
                    text-align: justify;
                    font-weight: 400;
                    position: relative;
                    z-index: 2;
                    background: transparent;
                }
                .right-content {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    position: relative;
                    padding-left: 0;
                    z-index: 1;
                }
                .illustration {
                    position: relative;
                    width: 600px;
                    height: 480px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .main-background {
                    position: absolute;
                    width: 480px;
                    height: 400px;
                    background: linear-gradient(135deg, #e39bb3 0%, #d4879c 50%, #e39bb3 100%);
                    border-radius: 40px;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 1;
                    overflow: hidden;
                    box-shadow: 0 15px 40px rgba(227, 155, 179, 0.3);
                }
                .bg-pattern {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 24px,
                        rgba(255,255,255,0.08) 24px,
                        rgba(255,255,255,0.08) 48px
                    );
                }
                .bg-gradient {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 60%);
                }
                .person {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 2;
                }
                .person-head {
                    width: 80px;
                    height: 80px;
                    background: #f4c2a1;
                    border-radius: 50%;
                    position: relative;
                    z-index: 3;
                    box-shadow: 0 3px 12px rgba(0,0,0,0.15);
                }
                .person-face {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
                .person-eyes {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 10px;
                    justify-content: center;
                }
                .person-eye {
                    width: 10px;
                    height: 10px;
                    background: white;
                    border-radius: 50%;
                    border: 1px solid #333;
                    position: relative;
                }
                .person-eye::after {
                    content: '';
                    position: absolute;
                    width: 5px;
                    height: 5px;
                    background: black;
                    border-radius: 50%;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
                .person-mouth {
                    width: 10px;
                    height: 5px;
                    border: 2px solid black;
                    border-top: none;
                    border-radius: 0 0 10px 10px;
                    background: transparent;
                    margin: 0 auto;
                }
                .person-hair {
                    position: absolute;
                    top: -8px;
                    left: 12px;
                    width: 46px;
                    height: 25px;
                    background: #8B4513;
                    border-radius: 25px 25px 0 0;
                }
                .person-body {
                    width: 90px;
                    height: 120px;
                    background: linear-gradient(135deg, #4a9d8e 0%, #3d8275 100%);
                    border-radius: 15px;
                    position: relative;
                    top: -10px;
                    left: -10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.12);
                }
                .shirt-pattern {
                    position: absolute;
                    top: 25px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 40px;
                    height: 40px;
                    background: repeating-linear-gradient(
                        45deg,
                        rgba(255,255,255,0.15),
                        rgba(255,255,255,0.15) 4px,
                        transparent 4px,
                        transparent 8px
                    );
                    border-radius: 50%;
                }
                .person-arm-left, .person-arm-right {
                    width: 40px;
                    height: 12px;
                    background: #f4c2a1;
                    border-radius: 6px;
                    position: absolute;
                    top: 85px;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }
                .person-arm-left {
                    left: -35px;
                    transform: rotate(-30deg);
                }
                .person-arm-right {
                    right: -35px;
                    transform: rotate(30deg);
                }
                .person-leg-left, .person-leg-right {
                    width: 14px;
                    height: 45px;
                    background: #2d2d2d;
                    border-radius: 7px;
                    position: absolute;
                    bottom: -45px;
                    box-shadow: 0 3px 8px rgba(0,0,0,0.15);
                }
                .person-leg-left {
                    left: 22px;
                }
                .person-leg-right {
                    right: 22px;
                }
                .person-foot-left, .person-foot-right {
                    width: 25px;
                    height: 10px;
                    background: #8B4513;
                    border-radius: 12px;
                    position: absolute;
                    bottom: -55px;
                }
                .person-foot-left {
                    left: 17px;
                }
                .person-foot-right {
                    right: 17px;
                }
                .shape-bubble {
                    position: absolute;
                    background: linear-gradient(135deg, white 0%, #fdfdfd 100%);
                    border-radius: 15px;
                    padding: 8px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    z-index: 4;
                    animation: bubbleFloat 4s ease-in-out infinite;
                    border: 2px solid rgba(255,255,255,0.9);
                }
                .bubble-1 {
                    top: 10%;
                    left: 8%;
                    animation-delay: 0s;
                }
                .bubble-2 {
                    top: 10%;
                    right: 8%;
                    animation-delay: 0.5s;
                }
                .bubble-3 {
                    bottom: 10%;
                    left: 8%;
                    animation-delay: 1s;
                }
                .bubble-4 {
                    bottom: 10%;
                    right: 8%;
                    animation-delay: 1.5s;
                }
                .bubble-5 {
                    top: 50%;
                    left: 2%;
                    animation-delay: 2s;
                }
                .bubble-6 {
                    top: 50%;
                    right: 2%;
                    animation-delay: 2.5s;
                }
                .bubble-7 {
                    bottom: 2%;
                    left: 50%;
                    transform: translateX(-50%);
                    animation-delay: 3s;
                }
                .bubble-8 {
                    top: 2%;
                    left: 50%;
                    transform: translateX(-50%);
                    animation-delay: 3.5s;
                }
                @keyframes bubbleFloat {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-6px) scale(1.02); }
                }
                .speech-tail {
                    position: absolute;
                    width: 0;
                    height: 0;
                    border: 8px solid transparent;
                    border-top: 10px solid white;
                    bottom: -16px;
                    left: 50%;
                    transform: translateX(-50%);
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
                }
                .mini-shape {
                    width: 35px;
                    height: 35px;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 6px;
                    animation: shapeWiggle 3s ease-in-out infinite;
                    box-shadow: inset 0 1px 3px rgba(255,255,255,0.3);
                }
                @keyframes shapeWiggle {
                    0%, 100% { transform: rotate(0deg) scale(1); }
                    25% { transform: rotate(1.5deg) scale(1.02); }
                    75% { transform: rotate(-1.5deg) scale(0.98); }
                }
                .shocked-square { background: linear-gradient(135deg, #4a9d8e 0%, #5ab0a0 100%); }
                .angry-square { background: linear-gradient(135deg, #e39bb3 0%, #f0a8c3 100%); }
                .happy-circle { background: linear-gradient(135deg, #e39bb3 0%, #f0a8c3 100%); border-radius: 50%; }
                .sleepy-rect { background: linear-gradient(135deg, #4a9d8e 0%, #5ab0a0 100%); width: 40px; height: 28px; }
                .excited-triangle { width: 0; height: 0; border-left: 17px solid transparent; border-right: 17px solid transparent; border-bottom: 30px solid #e39bb3; background: transparent; }
                .calm-square { background: linear-gradient(135deg, #4a9d8e 0%, #5ab0a0 100%); }
                .worried-rect { background: linear-gradient(135deg, #e39bb3 0%, #f0a8c3 100%); width: 40px; height: 26px; }
                .reading-square { background: linear-gradient(135deg, #e39bb3 0%, #f0a8c3 100%); }
                .triangle-eyes {
                    position: absolute;
                    top: 6px;
                    left: 50%;
                    transform: translateX(-50%);
                }
                .shape-eyes {
                    position: absolute;
                    display: flex;
                    gap: 5px;
                    top: 25%;
                    left: 50%;
                    transform: translateX(-50%);
                }
                .shape-eye {
                    width: 6px;
                    height: 6px;
                    background: white;
                    border-radius: 50%;
                    border: 1px solid #333;
                    position: relative;
                }
                .shape-eye::after {
                    content: '';
                    position: absolute;
                    width: 3px;
                    height: 3px;
                    background: black;
                    border-radius: 50%;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
                .shape-eye.shocked { width: 8px; height: 8px; }
                .shape-eye.shocked::after { width: 4px; height: 4px; }
                .shape-eye.angry { transform: skew(-15deg) rotate(-8deg); }
                .shape-eye.sleepy { height: 2px; border-radius: 2px; background: black; border: none; margin-top: 2px; }
                .shape-eye.sleepy::after { display: none; }
                .shape-eye.happy::after { transform: translate(-50%, -50%) scale(0.8); }
                .shape-eye.excited { animation: eyeTwinkle 1s ease-in-out infinite; }
                .shape-eye.calm { opacity: 0.8; }
                .shape-eye.worried { transform: rotate(8deg); }
                .shape-eye.focused { width: 5px; height: 5px; }
                @keyframes eyeTwinkle {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                }
                .shape-mouth {
                    position: absolute;
                    bottom: 18%;
                    left: 50%;
                    transform: translateX(-50%);
                }
                .shocked-mouth { width: 6px; height: 8px; background: black; border-radius: 50%; }
                .angry-mouth { width: 8px; height: 2px; background: black; border-radius: 1px; transform: translateX(-50%) rotate(8deg); }
                .happy-mouth { width: 8px; height: 3px; border: 1px solid black; border-top: none; border-radius: 0 0 8px 8px; background: transparent; }
                .sleepy-mouth { width: 6px; height: 1px; background: black; border-radius: 1px; }
                .excited-mouth { width: 8px; height: 3px; border: 1px solid black; border-top: none; border-radius: 0 0 8px 8px; background: transparent; }
                .calm-mouth { width: 7px; height: 1px; background: black; border-radius: 1px; }
                .worried-mouth { width: 7px; height: 2px; border: 1px solid black; border-bottom: none; border-radius: 7px 7px 0 0; background: transparent; transform: translateX(-50%) rotate(180deg); }
                .shape-blush {
                    position: absolute;
                    width: 5px;
                    height: 3px;
                    background: #ffb3ba;
                    border-radius: 50%;
                    top: 40%;
                    z-index: 2;
                }
                .shape-blush.left { left: 12%; }
                .shape-blush.right { right: 12%; }
                .mini-book {
                    position: absolute;
                    width: 12px;
                    height: 8px;
                    background: #2d2d2d;
                    border-radius: 1px;
                    top: 30%;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 2;
                }
                .book-pages {
                    position: absolute;
                    width: 8px;
                    height: 6px;
                    background: white;
                    top: 1px;
                    left: 1px;
                    border-radius: 1px;
                }
                .book-pages::after {
                    content: '';
                    position: absolute;
                    width: 6px;
                    height: 1px;
                    background: #ddd;
                    top: 1px;
                    left: 1px;
                }
                .mini-arms {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
                .mini-arm {
                    position: absolute;
                    width: 6px;
                    height: 1px;
                    background: black;
                    border-radius: 1px;
                }
                .mini-arm.left {
                    left: -10px;
                    top: -1px;
                    transform: rotate(-25deg);
                }
                .mini-arm.right {
                    right: -10px;
                    top: -1px;
                    transform: rotate(25deg);
                }
                .floating-decorations {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    z-index: 5;
                }
                .decoration {
                    position: absolute;
                    font-size: 16px;
                    animation: decorationFloat 6s ease-in-out infinite;
                }
                .star-1 {
                    top: 5%;
                    left: 5%;
                    animation-delay: 0s;
                }
                .star-2 {
                    bottom: 55%;
                    right: 35%;
                    animation-delay: 2s;
                }
                .heart {
                    bottom: 45%;
                    left: 2%;
                    animation-delay: 1s;
                }
                .book-emoji {
                    bottom: 2%;
                    right: 5%;
                    animation-delay: 3s;
                }
                @keyframes decorationFloat {
                    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
                    50% { transform: translateY(-6px) rotate(3deg); opacity: 1; }
                }
                .navigation-buttons-fixed {
                    position: fixed;
                    left: 0;
                    right: 0;
                    bottom: 32px;
                    width: 100vw;
                    display: flex;
                    justify-content: space-between;
                    pointer-events: none;
                    z-index: 20;
                }
                .nav-button-fixed {
                    pointer-events: auto;
                    display: inline-block;
                    padding: 16px 40px;
                    font-size: 1.2rem;
                    font-weight: 700;
                    color: #222;
                    background: linear-gradient(135deg, #b7eacb 0%, #a3d9b1 100%);
                    border-radius: 32px;
                    text-align: center;
                    text-decoration: none;
                    box-shadow: 0 4px 16px rgba(120, 200, 140, 0.18);
                    border: none;
                    outline: none;
                    transition: background 0.3s, transform 0.2s;
                    margin: 0 32px;
                    min-width: 120px;
                    letter-spacing: 0.5px;
                }
                .nav-button-fixed:active,
                .nav-button-fixed:hover {
                    background: linear-gradient(135deg, #a3d9b1 0%, #b7eacb 100%);
                    transform: translateY(-2px) scale(1.04);
                    box-shadow: 0 8px 24px rgba(120, 200, 140, 0.22);
                }
                .back-button-fixed {
                    align-self: flex-end;
                }
                .next-button-fixed {
                    align-self: flex-end;
                }
                @media (max-width: 600px) {
                    .nav-button-fixed {
                        padding: 12px 24px;
                        font-size: 1rem;
                        min-width: 90px;
                        margin: 0 12px;
                    }
                    .navigation-buttons-fixed {
                        bottom: 16px;
                    }
                }
                `
            }} />
        </>
    );
};

export default Home;
