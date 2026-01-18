import React from 'react';
import { calculateFoodStats, calculateCurrentSatiety, getSatietyLevel, getDateRangeTimestamps, calculateDayStats, formatDateDisplay } from '../utils';

function StatCard({ label, value, unit }) {
    return (
        <div className="stat-card">
            <h4>{label}</h4>
            <span className="stat-text">
                <span className="font-bolder">{value}</span> {unit}
            </span>
        </div>
    );
}

export default function Stats({ history, selectedDate }) {
    const stats = calculateFoodStats(history);
    const dayStats = calculateDayStats(history, selectedDate);

    // For historical dates, calculate satiety as of end of that day
    // For today, use current time
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDay = new Date(selectedDate);
    selectedDay.setHours(0, 0, 0, 0);
    const isToday = selectedDay.getTime() === today.getTime();

    const asOfTime = isToday ? null : getDateRangeTimestamps(selectedDate).end;
    const currentSatiety = calculateCurrentSatiety(history, asOfTime);
    const satietyLevel = getSatietyLevel(currentSatiety);

    const dateLabel = formatDateDisplay(selectedDate);

    return (
        <div className="section-header-container">
            <div className="section-header">
                <i className="fa-solid fa-chart-simple"></i>
                <h2>Stats {dateLabel !== "Today" ? `(${dateLabel})` : ""}</h2>
            </div>
            <div className="stats-grid">
                <StatCard label="Current Satiety" value={currentSatiety} unit={`(${satietyLevel})`} />
                <StatCard label="Calories" value={dayStats.day_nutrition} unit="Cal" />
                <StatCard label="Cost" value={dayStats.day_cost} unit="$" />
                <StatCard label="Foods" value={dayStats.day_count} unit="items" />
                <StatCard label="Avg Daily Cal (All Time)" value={stats.daily_nutrition} unit="Cal" />
            </div>
        </div>
    );
}
