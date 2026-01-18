import React from 'react';

export default function Hero({ handleShowModal }) {
    return (
        <div className="hero-section">
            <h1 className="hero-title">
                <span className="text-gradient">Pawsome</span> Nutrition Tracker
            </h1>

            <p className="hero-subtitle">
                Food tracking for your beloved pet. Ensure they get the perfect balance of nutrition, treats, and love every single day.
            </p>

            <div className="hero-fact">
                <i className="fa-solid fa-info-circle"></i>
                <p>Did you know? Cats need ample hydration but often lack thirst drive—wet food helps!</p>
            </div>
        </div>
    );
}
