import React from 'react';

// Main About Page Component
export const AboutPageLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="about-container">
            {children}
            <style dangerouslySetInnerHTML={{
                __html: `
                .about-container {
                    width: 100vw;
                    min-height: 100vh;
                    background: linear-gradient(to bottom, #f8f8f8 0%, #f8f8f8 85%, #e39bb3 85%, #e39bb3 100%);
                    position: relative;
                    padding: 0;
                }
                `
            }} />
        </div>
    );
};

// Header Component with Logo
export const AboutHeader: React.FC = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <h1 className="logo-text">GeoQuest</h1>
                            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .header {
                    position: absolute;
                    top: 30px;
                    left: 40px;
                    z-index: 10;
                }

                .logo-container {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .logo-text {
                    font-size: 2.5rem;
                    font-weight: 900;
                    color: #2d2d2d;
                    margin: 0;
                    letter-spacing: -1px;
                }

                .logo-icon {
                    width: 40px;
                    height: 40px;
                    object-fit: contain;
                }
                `
            }} />
        </div>
    );
};

// Main Content Layout
export const AboutMainContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="main-content">
            {children}
            <style dangerouslySetInnerHTML={{
                __html: `
                .main-content {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 100vh;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 60px;
                }
                `
            }} />
        </div>
    );
};

// Left Content Section
export const AboutLeftContent: React.FC = () => {
    return (
        <div className="left-content">
            <h2 className="tagline">backed by mathematics</h2>
            <p className="description">
                GeoQuest menghadirkan materi bangun datar yang interaktif, rumus luas dan keliling yang mudah dipahami, serta berbagai quiz menarik agar siswa aktif berpikir dan memahami konsep secara efektif!
            </p>
            <style dangerouslySetInnerHTML={{
                __html: `
                .left-content {
                    flex: 1;
                    max-width: 450px;
                    padding-right: 60px;
                }

                .tagline {
                    font-size: 3rem;
                    font-weight: 700;
                    color: #e39bb3;
                    margin-bottom: 40px;
                    line-height: 1.1;
                    letter-spacing: -1px;
                }

                .description {
                    font-size: 1rem;
                    line-height: 1.7;
                    color: #2d2d2d;
                    text-align: justify;
                    font-weight: 400;
                }
                `
            }} />
        </div>
    );
};

// Person Character Component
export const PersonCharacter: React.FC = () => {
    return (
        <div className="person">
            <div className="person-head"></div>
            <div className="person-body"></div>
            <div className="person-arm-left"></div>
            <div className="person-arm-right"></div>
            <div className="person-leg-left"></div>
            <div className="person-leg-right"></div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .person {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 2;
                }

                .person-head {
                    width: 50px;
                    height: 50px;
                    background: #2d2d2d;
                    border-radius: 50%;
                    position: relative;
                    z-index: 3;
                }

                .person-body {
                    width: 70px;
                    height: 100px;
                    background: #4a9d8e;
                    border-radius: 8px;
                    position: relative;
                    top: -5px;
                    left: -10px;
                }

                .person-arm-left {
                    position: absolute;
                    width: 30px;
                    height: 8px;
                    background: #2d2d2d;
                    border-radius: 4px;
                    top: 65px;
                    left: -25px;
                    transform: rotate(-20deg);
                }

                .person-arm-right {
                    position: absolute;
                    width: 30px;
                    height: 8px;
                    background: #2d2d2d;
                    border-radius: 4px;
                    top: 65px;
                    right: -25px;
                    transform: rotate(20deg);
                }

                .person-leg-left {
                    position: absolute;
                    width: 8px;
                    height: 40px;
                    background: #2d2d2d;
                    border-radius: 4px;
                    bottom: -40px;
                    left: 15px;
                }

                .person-leg-right {
                    position: absolute;
                    width: 8px;
                    height: 40px;
                    background: #2d2d2d;
                    border-radius: 4px;
                    bottom: -40px;
                    right: 15px;
                }
                `
            }} />
        </div>
    );
};

// Individual Shape Bubble Component
interface ShapeBubbleProps {
    position: string;
    shapeType: 'shocked-square' | 'angry-square' | 'happy-circle' | 'sleepy-rect' | 'excited-triangle' | 'calm-square' | 'worried-rect' | 'reading-square';
    bubbleNumber: number;
}

export const ShapeBubble: React.FC<ShapeBubbleProps> = ({ position, shapeType, bubbleNumber }) => {
    const renderShape = () => {
        switch (shapeType) {
            case 'shocked-square':
                return (
                    <div className="mini-shape shocked-square">
                        <div className="shape-eyes">
                            <div className="shape-eye"></div>
                            <div className="shape-eye"></div>
                        </div>
                        <div className="shape-mouth shocked"></div>
                    </div>
                );
            case 'angry-square':
                return (
                    <div className="mini-shape angry-square">
                        <div className="shape-eyes">
                            <div className="shape-eye angry"></div>
                            <div className="shape-eye angry"></div>
                        </div>
                        <div className="shape-mouth angry"></div>
                    </div>
                );
            case 'happy-circle':
                return (
                    <div className="mini-shape happy-circle">
                        <div className="shape-eyes">
                            <div className="shape-eye"></div>
                            <div className="shape-eye"></div>
                        </div>
                        <div className="shape-mouth happy"></div>
                    </div>
                );
            case 'sleepy-rect':
                return (
                    <div className="mini-shape sleepy-rect">
                        <div className="shape-eyes">
                            <div className="shape-eye sleepy"></div>
                            <div className="shape-eye sleepy"></div>
                        </div>
                    </div>
                );
            case 'excited-triangle':
                return (
                    <div className="mini-shape excited-triangle">
                        <div className="shape-eyes triangle-eyes">
                            <div className="shape-eye"></div>
                            <div className="shape-eye"></div>
                        </div>
                        <div className="shape-mouth happy"></div>
                    </div>
                );
            case 'calm-square':
                return (
                    <div className="mini-shape calm-square">
                        <div className="shape-eyes">
                            <div className="shape-eye"></div>
                            <div className="shape-eye"></div>
                        </div>
                        <div className="shape-mouth calm"></div>
                    </div>
                );
            case 'worried-rect':
                return (
                    <div className="mini-shape worried-rect">
                        <div className="shape-eyes">
                            <div className="shape-eye worried"></div>
                            <div className="shape-eye worried"></div>
                        </div>
                        <div className="shape-mouth worried"></div>
                    </div>
                );
            case 'reading-square':
                return (
                    <div className="mini-shape reading-square">
                        <div className="mini-book"></div>
                        <div className="shape-eyes">
                            <div className="shape-eye small"></div>
                            <div className="shape-eye small"></div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className={`shape-bubble bubble-${bubbleNumber}`} style={{ position: 'absolute', ...JSON.parse(position) }}>
            <div className="speech-tail"></div>
            {renderShape()}
        </div>
    );
};

// Complete Illustration Component
export const AboutIllustration: React.FC = () => {
    return (
        <div className="right-content">
            <div className="illustration">
                <div className="main-background"></div>
                <PersonCharacter />
                
                <ShapeBubble 
                    position='{"top": "20px", "left": "60px"}' 
                    shapeType="shocked-square" 
                    bubbleNumber={1} 
                />
                <ShapeBubble 
                    position='{"top": "30px", "right": "50px"}' 
                    shapeType="angry-square" 
                    bubbleNumber={2} 
                />
                <ShapeBubble 
                    position='{"top": "120px", "right": "20px"}' 
                    shapeType="happy-circle" 
                    bubbleNumber={3} 
                />
                <ShapeBubble 
                    position='{"bottom": "180px", "left": "30px"}' 
                    shapeType="sleepy-rect" 
                    bubbleNumber={4} 
                />
                <ShapeBubble 
                    position='{"bottom": "120px", "right": "60px"}' 
                    shapeType="excited-triangle" 
                    bubbleNumber={5} 
                />
                <ShapeBubble 
                    position='{"bottom": "200px", "left": "-20px"}' 
                    shapeType="calm-square" 
                    bubbleNumber={6} 
                />
                <ShapeBubble 
                    position='{"top": "80px", "left": "20px"}' 
                    shapeType="worried-rect" 
                    bubbleNumber={7} 
                />
                <ShapeBubble 
                    position='{"top": "140px", "left": "80px"}' 
                    shapeType="reading-square" 
                    bubbleNumber={8} 
                />
            </div>
            
            <style dangerouslySetInnerHTML={{
                __html: `
                .right-content {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    position: relative;
                }

                .illustration {
                    position: relative;
                    width: 500px;
                    height: 500px;
                }

                .main-background {
                    position: absolute;
                    width: 280px;
                    height: 350px;
                    background: #e39bb3;
                    border-radius: 25px;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 1;
                }

                .shape-bubble {
                    background: white;
                    border-radius: 12px;
                    padding: 8px;
                    box-shadow: 0 3px 10px rgba(0,0,0,0.1);
                    z-index: 4;
                }

                .speech-tail {
                    position: absolute;
                    width: 0;
                    height: 0;
                    border: 6px solid transparent;
                    border-top: 8px solid white;
                    bottom: -12px;
                    left: 50%;
                    transform: translateX(-50%);
                }

                .mini-shape {
                    width: 35px;
                    height: 35px;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .shocked-square, .angry-square, .calm-square, .reading-square, .sleepy-rect, .worried-rect {
                    border-radius: 4px;
                }

                .shocked-square { background: #4a9d8e; }
                .angry-square { background: #e39bb3; }
                .happy-circle { background: #e39bb3; border-radius: 50%; }
                .sleepy-rect { background: #4a9d8e; width: 40px; height: 30px; }
                .excited-triangle { width: 0; height: 0; border-left: 17px solid transparent; border-right: 17px solid transparent; border-bottom: 30px solid #e39bb3; background: transparent; }
                .calm-square { background: #4a9d8e; }
                .worried-rect { background: #e39bb3; width: 40px; height: 28px; }
                .reading-square { background: #e39bb3; }

                .triangle-eyes {
                    position: absolute;
                    top: 8px;
                    left: 50%;
                    transform: translateX(-50%);
                }

                .shape-eyes {
                    position: absolute;
                    display: flex;
                    gap: 6px;
                    top: 30%;
                    left: 50%;
                    transform: translateX(-50%);
                }

                .shape-eye {
                    width: 6px;
                    height: 6px;
                    background: white;
                    border-radius: 50%;
                    border: 1px solid #333;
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

                .shape-eye.angry { transform: skew(-20deg); }
                .shape-eye.sleepy { height: 2px; border-radius: 2px; background: black; border: none; margin-top: 2px; }
                .shape-eye.sleepy::after { display: none; }
                .shape-eye.worried { transform: rotate(15deg); }
                .shape-eye.small { width: 4px; height: 4px; }

                .shape-mouth {
                    position: absolute;
                    bottom: 25%;
                    left: 50%;
                    transform: translateX(-50%);
                }

                .shape-mouth.shocked { width: 8px; height: 10px; background: black; border-radius: 50%; }
                .shape-mouth.angry { width: 10px; height: 3px; background: black; border-radius: 2px; transform: translateX(-50%) rotate(15deg); }
                .shape-mouth.happy { width: 10px; height: 4px; border: 2px solid black; border-top: none; border-radius: 0 0 10px 10px; background: transparent; }
                .shape-mouth.calm { width: 8px; height: 2px; background: black; border-radius: 1px; }
                .shape-mouth.worried { width: 8px; height: 3px; border: 1px solid black; border-bottom: none; border-radius: 8px 8px 0 0; background: transparent; transform: translateX(-50%) rotate(180deg); }

                .mini-book {
                    position: absolute;
                    width: 12px;
                    height: 8px;
                    background: #333;
                    border-radius: 1px;
                    top: 40%;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 2;
                }

                .mini-book::before {
                    content: '';
                    position: absolute;
                    width: 8px;
                    height: 6px;
                    background: white;
                    top: 1px;
                    left: 1px;
                    border-radius: 1px;
                }
                `
            }} />
        </div>
    );
};

// Navigation Buttons Component
interface NavigationButtonsProps {
    backHref?: string;
    nextHref?: string;
    backText?: string;
    nextText?: string;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({ 
    backHref = "/", 
    nextHref = "/dashboard", 
    backText = "Kembali", 
    nextText = "Lanjut" 
}) => {
    return (
        <div className="navigation-buttons">
            <a href={backHref} className="nav-button back-button">
                {backText}
            </a>
            <a href={nextHref} className="nav-button next-button">
                {nextText}
            </a>
            <style dangerouslySetInnerHTML={{
                __html: `
                .navigation-buttons {
                    position: absolute;
                    bottom: 30px;
                    left: 0;
                    right: 0;
                    display: flex;
                    justify-content: space-between;
                    padding: 0 40px;
                    z-index: 10;
                }

                .nav-button {
                    background: #a8d5ba;
                    color: #2d2d2d;
                    padding: 12px 24px;
                    border-radius: 20px;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 1rem;
                    box-shadow: 0 4px 12px rgba(168, 213, 186, 0.4);
                    transition: all 0.2s ease;
                    min-width: 100px;
                    text-align: center;
                }

                .nav-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(168, 213, 186, 0.5);
                    background: #95c7a7;
                }
                `
            }} />
        </div>
    );
};
