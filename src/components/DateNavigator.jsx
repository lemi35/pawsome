import React from 'react';
import { formatDateDisplay } from '../utils';

export default function DateNavigator({ selectedDate, onDateChange }) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selected = new Date(selectedDate);
    selected.setHours(0, 0, 0, 0);

    const isToday = selected.getTime() === today.getTime();
    const isFutureDate = selected.getTime() > today.getTime();

    function goToPreviousDay() {
        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() - 1);
        onDateChange(newDate);
    }

    function goToNextDay() {
        if (isFutureDate) return;

        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() + 1);

        // Don't go beyond today
        if (newDate.getTime() > today.getTime()) {
            onDateChange(today);
        } else {
            onDateChange(newDate);
        }
    }

    function goToToday() {
        onDateChange(today);
    }

    function handleDateInputChange(e) {
        const [year, month, day] = e.target.value.split('-').map(Number);
        // Create date in local time (months are 0-indexed)
        const newDate = new Date(year, month - 1, day);

        // Prevent selecting future dates
        if (newDate.getTime() > today.getTime()) {
            onDateChange(today);
        } else {
            onDateChange(newDate);
        }
    }

    // Format date for input (YYYY-MM-DD)
    const dateInputValue = selected.toISOString().split('T')[0];
    const maxDateValue = today.toISOString().split('T')[0];

    return (
        <div className="section-header-container">
            <div className="section-header">
                <i className="fa-solid fa-calendar-days"></i>
                <h2>View Date</h2>
            </div>

            <div className="info-card">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button
                            onClick={goToPreviousDay}
                            className="secondary-button"
                            style={{ padding: '0.5rem 1rem' }}
                            title="Previous Day"
                        >
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            minWidth: '180px'
                        }}>
                            <input
                                type="date"
                                value={dateInputValue}
                                max={maxDateValue}
                                onChange={handleDateInputChange}
                                style={{
                                    padding: '0.5rem',
                                    borderRadius: 'var(--border-radius-small)',
                                    border: '1px solid var(--border-primary)',
                                    background: 'var(--background-primary)',
                                    color: 'var(--text-primary)',
                                    fontSize: '1rem',
                                    cursor: 'pointer'
                                }}
                            />
                        </div>

                        <button
                            onClick={goToNextDay}
                            className="secondary-button"
                            style={{ padding: '0.5rem 1rem' }}
                            disabled={isToday}
                            title="Next Day"
                        >
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span className="font-bolder" style={{ fontSize: '1.1rem' }}>
                            {formatDateDisplay(selectedDate)}
                        </span>

                        {!isToday && (
                            <button
                                onClick={goToToday}
                                className="cta-button"
                                style={{ padding: '0.5rem 1rem' }}
                            >
                                <p>Today</p>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
