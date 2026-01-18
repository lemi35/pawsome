import React from 'react';
import { timeSinceConsumption, getDateRangeTimestamps, parseHistoryKey } from '../utils';

export default function History({ history, selectedDate, onDeleteFood }) {
    // Sort history by time (newest first)
    const sortedHistory = Object.entries(history).sort((a, b) => parseHistoryKey(b[0]) - parseHistoryKey(a[0]));

    // Get the date range for highlighting
    const { start: dayStart, end: dayEnd } = getDateRangeTimestamps(selectedDate);

    return (
        <div className="section-header-container">
            <div className="section-header">
                <i className="fa-solid fa-clock-rotate-left"></i>
                <h2>History</h2>
            </div>
            <p>
                <i>Click for more information!</i>
            </p>

            <div className="info-card">
                <div className="history-list">
                    {sortedHistory.length === 0 && <p>No logs yet.</p>}
                    {sortedHistory.map(([timestamp, entry], index) => {
                        const ts = parseHistoryKey(timestamp);
                        const isFromSelectedDate = ts >= dayStart && ts <= dayEnd;

                        return (
                            <div
                                key={index}
                                className="history-card"
                                style={{
                                    ...(isFromSelectedDate ? {
                                        border: '2px solid var(--color-link)',
                                        background: 'var(--background-secondary)'
                                    } : {}),
                                    position: 'relative'
                                }}
                            >
                                <i className="fa-solid fa-bowl-food"></i>
                                <div className="history-card-stat card">
                                    <p className="font-bolder">{entry.name}</p>
                                    <p>${entry.cost.toFixed(2)}</p>
                                    <p>{timeSinceConsumption(ts)} ago</p>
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
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
