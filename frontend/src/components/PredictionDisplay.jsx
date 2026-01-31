import React, { useEffect, useState } from 'react';
import './PredictionDisplay.css';

const PredictionDisplay = ({ result, onReset }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Trigger entrance animation
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    if (!result) return null;

    const { breed, confidence, image, basicInfo, advancedInfo } = result.data;

    return (
        <div className={`prediction-container ${visible ? 'visible' : ''}`}>

            {/* Section 1: Identity & Confidence */}
            <section className="section identity-section">
                <div className="section-content">
                    <div className="image-wrapper">
                        <img src={image} alt={breed} className="breed-image" />
                        <div className="confidence-badge">
                            <span className="confidence-value">{confidence}%</span>
                            <span className="confidence-label">Confidence</span>
                        </div>
                    </div>
                    <div className="identity-details">
                        <h2 className="section-title">Identified Breed</h2>
                        <h1 className="breed-name">{breed}</h1>
                        <div className="progress-container">
                            <div className="progress-bar" style={{ width: `${confidence}%` }}></div>
                        </div>
                        <p className="confidence-text">
                            Our AI is <strong>{confidence}%</strong> sure this is a {breed}.
                        </p>
                    </div>
                </div>
            </section>

            {/* Section 2: Basic Information */}
            <section className="section basic-info-section">
                <h2 className="section-header">Basic Traits & Characteristics</h2>
                <div className="grid-cards">
                    <div className="info-card">
                        <div className="icon">🥛</div>
                        <h3>Milk Yield</h3>
                        <p>{basicInfo.milkYield}</p>
                    </div>
                    <div className="info-card">
                        <div className="icon">📏</div>
                        <h3>Avg Height</h3>
                        <p>{basicInfo.avgHeight}</p>
                    </div>
                    <div className="info-card">
                        <div className="icon">⚖️</div>
                        <h3>Avg Weight</h3>
                        <p>{basicInfo.avgWeight}</p>
                    </div>
                </div>

                <div className="pros-cons-grid">
                    <div className="list-card advantages">
                        <h3>✅ Advantages</h3>
                        <ul>
                            {basicInfo.advantages.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="list-card disadvantages">
                        <h3>⚠️ Considerations</h3>
                        <ul>
                            {basicInfo.disadvantages.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Section 3: Advanced Details */}
            <section className="section advanced-info-section">
                <h2 className="section-header">Cultural & Ecological Profile</h2>
                <div className="details-layout">
                    <div className="detail-row">
                        <span className="detail-label">Origin:</span>
                        <span className="detail-value">{advancedInfo.origin}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Lifespan:</span>
                        <span className="detail-value">{advancedInfo.lifespan}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Dietary Needs:</span>
                        <span className="detail-value">{advancedInfo.diet}</span>
                    </div>

                    <div className="highlight-box">
                        <h3>🌍 Cultural Significance</h3>
                        <p>{advancedInfo.culturalSignificance}</p>
                    </div>

                    {advancedInfo.festivals && (
                        <div className="highlight-box festival">
                            <h3>🎉 Festivals & Rituals</h3>
                            <p>{advancedInfo.festivals}</p>
                        </div>
                    )}
                </div>
            </section>

            <button className="reset-button" onClick={onReset}>
                Analyze Another Image
            </button>

        </div>
    );
};

export default PredictionDisplay;
