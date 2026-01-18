import React from 'react';
import { getNutritionAmount, DAILY_CALORIE_GOAL, getDateRangeTimestamps, formatDateDisplay, parseHistoryKey } from '../utils';

export default function FoodConsumedToday({ history, selectedDate, onDeleteFood }) {
    const { start: dayStart, end: dayEnd } = getDateRangeTimestamps(selectedDate);

    const dayLog = Object.entries(history)
        .filter(([timestamp]) => {
            const ts = parseHistoryKey(timestamp);
            return ts >= dayStart && ts <= dayEnd;
        })
        .sort((a, b) => parseHistoryKey(b[0]) - parseHistoryKey(a[0]));

    const caloriesConsumed = dayLog.reduce((acc, [_, entry]) => {
        return acc + getNutritionAmount(entry.name);
    }, 0);

    const caloriesRemaining = Math.max(0, DAILY_CALORIE_GOAL - caloriesConsumed);
    const percentage = Math.min(100, Math.round((caloriesConsumed / DAILY_CALORIE_GOAL) * 100));



    const dateDisplay = formatDateDisplay(selectedDate);

    return (
        <div className="section-header-container">
            <div className="section-header">
                <i className="fa-solid fa-calendar-day"></i>
                <h2>Food Consumed - {dateDisplay}</h2>
            </div>

            <div className="info-card">
                <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1rem' }}>
                    <div className="stat-card">
                        <h4>Consumed</h4>
                        <span className="stat-text">
                            <span className="font-bolder">{caloriesConsumed}</span> Cal
                        </span>
                    </div>
                    <div className="stat-card">
                        <h4>Goal</h4>
                        <span className="stat-text">
                            <span className="font-bolder">{DAILY_CALORIE_GOAL}</span> Cal
                        </span>
                    </div>
                    <div className="stat-card">
                        <h4>Remaining</h4>
                        <span className="stat-text">
                            <span className="font-bolder">{caloriesRemaining}</span> Cal
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                        <span>Progress</span>
                        <span className="font-bolder">{percentage}%</span>
                    </div>
                    <div style={{
                        width: '100%',
                        height: '1.5rem',
                        background: 'var(--background-muted)',
                        border: '1px solid var(--border-primary)',
                        borderRadius: 'var(--border-radius-small)',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <div style={{
                            width: `${percentage}%`,
                            height: '100%',
                            background: 'var(--color-link)',
                            transition: 'width 0.3s ease'
                        }}></div>
                    </div>
                </div>

                {dayLog.length > 0 && (
                    <div className="history-list">
                        {dayLog.map(([timestamp, entry], index) => {
                            const time = new Date(parseHistoryKey(timestamp)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                            return (
                                <div key={index} className="history-card" style={{ position: 'relative' }}>
                                    <i className="fa-solid fa-bowl-food"></i>
                                    <div className="history-card-stat card">
                                        <p className="font-bolder">{entry.name}</p>
                                        <p>{getNutritionAmount(entry.name)} Cal</p>
                                        <p>at {time}</p>
                                    </div>
                                    {onDeleteFood && (
                                        <button
                                            onClick={() => onDeleteFood(timestamp)}
                                            style={{
                                                position: 'absolute',
                                                right: '0.5rem',
                                                top: '0.5rem',
                                                background: 'transparent',
                                                color: 'var(--text-secondary, #666)',
                                                border: 'none',
                                                borderRadius: '50%',
                                                width: '1.5rem',
                                                height: '1.5rem',
                                                cursor: 'pointer',
                                                fontSize: '1.2rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s',
                                                lineHeight: '1'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = 'var(--color-error, #e11d48)';
                                                e.target.style.color = 'white';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = 'transparent';
                                                e.target.style.color = 'var(--text-secondary, #666)';
                                            }}
                                            title="Delete this entry"
                                        >
                                            ×
                                        </button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
                {dayLog.length === 0 && <p style={{ opacity: 0.7 }}>No food logged on this date.</p>}
            </div>
        </div>
    );
}
