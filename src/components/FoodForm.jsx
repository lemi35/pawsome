import React, { useState, useRef } from 'react';
import { foodOptions } from '../utils';

export default function FoodForm({ onAddFood, handleShowModal, selectedDate }) {
    const [selectedFood, setSelectedFood] = useState('');
    const [cost, setCost] = useState('');

    // Initialize time with current time
    const now = new Date();
    const [hour, setHour] = useState(now.getHours());
    const [minute, setMinute] = useState(now.getMinutes());

    const costInputRef = useRef(null);

    const topFoodOptions = foodOptions.slice(0, 12); // Show top 12 for quick add
    const allFoodOptions = [...foodOptions].sort((a, b) => a.name.localeCompare(b.name));

    function handleSubmission(name, amount) {
        if (!name) return;

        // Create timestamp from selected date and time
        const date = new Date(selectedDate || new Date());
        date.setHours(parseInt(hour) || 0);
        date.setMinutes(parseInt(minute) || 0);
        const timestamp = date.toISOString();


        onAddFood(name, amount, timestamp);
        setSelectedFood('');
        setCost('');

        // Reset time to now
        const now = new Date();
        setHour(now.getHours());
        setMinute(now.getMinutes());
    }

    function handleSubmit(e) {
        e.preventDefault();
        handleSubmission(selectedFood, cost);
    }

    return (
        <div className="section-header-container">
            <div className="section-header">
                <i className="fa-solid fa-utensils"></i>
                <h2>Log Food</h2>
            </div>

            <div className="info-card">
                <h4>Quick Add</h4>
                <div className="food-grid">
                    {topFoodOptions.map((food, index) => (
                        <button
                            type="button"
                            key={index}
                            className="button-card"
                            onClick={() => {
                                setSelectedFood(food.name);
                                costInputRef.current?.focus();
                            }}
                        >
                            <h4>{food.name}</h4>
                            <p>{food.nutrition} Cal</p>
                        </button>
                    ))}
                </div>
            </div>

            <form className="info-card" onSubmit={handleSubmit}>
                <h4>Or Select Option</h4>
                <div className="benefits-list">
                    <select
                        id="food-select"
                        name="food_select"
                        value={selectedFood}
                        onChange={(e) => setSelectedFood(e.target.value)}
                    >
                        <option value="">Select a Food...</option>
                        {allFoodOptions.map((food, index) => (
                            <option key={index} value={food.name}>
                                {food.name} ({food.nutrition} Cal)
                            </option>
                        ))}
                    </select>

                    <div className="register-container">
                        <label htmlFor="hour-input">Time:</label>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <input
                                type="number"
                                id="hour-input"
                                name="hour"
                                min="0"
                                max="23"
                                className="buttonless"
                                style={{ width: '60px' }}
                                value={hour}
                                onChange={(e) => setHour(e.target.value)}
                            />
                            <span>:</span>
                            <input
                                type="number"
                                id="minute-input"
                                name="minute"
                                min="0"
                                max="59"
                                className="buttonless"
                                style={{ width: '60px' }}
                                value={minute}
                                onChange={(e) => setMinute(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="register-container">
                        <label htmlFor="cost-input">Cost ($):</label>
                        <input
                            ref={costInputRef}
                            type="number"
                            id="cost-input"
                            name="cost"
                            step="0.01"
                            placeholder="0.00"
                            className="buttonless"
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="card-button-primary">
                        Add Food
                    </button>
                </div>
            </form>
        </div>
    );
}
