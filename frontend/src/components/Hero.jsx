import React, { useState, useRef } from 'react';
import './Hero.css'; // We will define this next

const Hero = ({ onUploadStart }) => {
    const [dragActive, setDragActive] = useState(false);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        onUploadStart(file);
    };

    const onButtonClick = () => {
        inputRef.current.click();
    };

    return (
        <div className="hero-container">
            <div className="hero-content">
                <h1 className="hero-title">
                    Discover Your <span className="highlight">Cattle's Breed</span>
                </h1>
                <p className="hero-subtitle">
                    Advanced AI-powered identification with detailed insights into lineage, care, and characteristics.
                </p>

                <form
                    className={`upload-zone ${dragActive ? "drag-active" : ""}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={onButtonClick}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        className="file-input"
                        accept="image/*"
                        onChange={handleChange}
                    />
                    <div className="upload-content">
                        <div className="upload-icon">📸</div>
                        <p>Drag & Drop your cattle image here or <span>Click to Upload</span></p>
                    </div>
                </form>
            </div>
            <div className="hero-background"></div>
        </div>
    );
};

export default Hero;
