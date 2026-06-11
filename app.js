/**
 * Pulse Custom System Core Architecture Engine
 * Architecture Map: Multi-Dimensional Analytical State Persistence Tracking Array
 */

// 1. Static Configuration Matrix Object (Immutable Template Structure)
const PROTOCOL_STRUCTURE = [
    {
        section: "🌅 Morning",
        items: [
            { id: "m1", name: "Wake Up", time: "4:50 AM", weight: 5, type: "routine", value: 0 },
            { id: "m2", name: "Fajr Prayer", time: "5:15 AM", weight: 15, type: "prayer", value: 1 },
            { id: "m3", name: "Deep Work Session #1", time: "5:30 AM - 8:00 AM", weight: 20, type: "work", value: 2.5 },
            { id: "m4", name: "Breakfast & Refresh", time: "8:00 AM - 9:30 AM", weight: 5, type: "routine", value: 0 }
        ]
    },
    {
        section: "💻 Productivity Block",
        items: [
            { id: "p1", name: "Deep Work Session #2", time: "9:30 AM - 1:00 PM", weight: 25, type: "work", value: 3.5 },
            { id: "p2", name: "Short Break / Rest", time: "Flexible", weight: 5, type: "routine", value: 0 }
        ]
    },
    {
        section: "🕌 Afternoon",
        items: [
            { id: "a1", name: "Zuhr Prayer", time: "1:30 PM", weight: 15, type: "prayer", value: 1 },
            { id: "a2", name: "Lunch", time: "Flexible", weight: 5, type: "routine", value: 0 },
            { id: "a3", name: "Rest / Recovery", time: "Until 3:30 PM", weight: 5, type: "routine", value: 0 },
            { id: "a4", name: "Deep Work Session #3", time: "3:30 PM - 4:30 PM", weight: 15, type: "work", value: 1.0 }
        ]
    },
    {
        section: "🎯 Evening",
        items: [
            { id: "e1", name: "Prepare for Center", time: "Flexible", weight: 5, type: "routine", value: 0 },
            { id: "e2", name: "Center Activities", time: "5:00 PM - 7:00 PM", weight: 15, type: "routine", value: 0 },
            { id: "e3", name: "Asr Prayer", time: "Flexible", weight: 15, type: "prayer", value: 1 },
            { id: "e4", name: "Maghrib Prayer", time: "Flexible", weight: 15, type: "prayer", value: 1 },
            { id: "e5", name: "Evening Routine", time: "Until 7:30 PM", weight: 5, type: "routine", value: 0 }
        ]
    },
    {
        section: "💼 Night Productivity",
        items: [
            { id: "n1", name: "Deep Work Session #4", time: "7:30 PM - 8:30 PM", weight: 15, type: "work", value: 1.0 },
            { id: "n2", name: "Dinner", time: "Flexible", weight: 5, type: "routine", value: 0 },
            { id: "n3", name: "Family / Relaxation Time", time: "Flexible", weight: 5, type: "routine", value: 0 },
            { id: "n4", name: "Daily Reflection", time: "Flexible", weight: 10, type: "routine", value: 0 },
            { id: "n5", name: "Sleep Preparation", time: "Flexible", weight: 5, type: "routine", value: 0 }
        ]
    }
];

const WEEK_INDEX_MAP = ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

// 2. Global Core State Engine Storage Variables
let userWorkspaceState = {
    currentSelectedDayIndex: 0,
    streak: 0,
    historicalPerformanceLog: {
        "Friday": [], "Saturday": [], "Sunday": [], "Monday": [], "Tuesday": [], "Wednesday": [], "Thursday": []
    }
};

// 3. Application Lifecycle Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    initializeLocalDatabaseState();
    detectAndSetCurrentCalendarDay();
    renderWeeklyNavigationHeader();
    renderInteractiveActiveWorkspace();
    calculateAppMetricsEngine();
    setupGlobalThemeHandler();
});

// 4. Initialization & Migration Management Functions
function initializeLocalDatabaseState() {
    const dataInstance = localStorage.getItem("pulse_v2_core_state");
    if (dataInstance) {
        userWorkspaceState = JSON.parse(dataInstance);
    } else {
        localStorage.setItem("pulse_v2_core_state", JSON.stringify(userWorkspaceState));
    }
}

function saveStateToLocalDatabase() {
    localStorage.setItem("pulse_v2_core_state", JSON.stringify(userWorkspaceState));
}

function detectAndSetCurrentCalendarDay() {
    const currentDayOfWeekIndex = new Date().getDay(); // 0 (Sun) to 6 (Sat)
    // Convert standard JavaScript Gregorian indices to the customized Friday-Thursday sequence layout
    const conversionArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const targetStringName = conversionArray[currentDayOfWeekIndex];
    const sequenceIndex = WEEK_INDEX_MAP.indexOf(targetStringName);
    
    userWorkspaceState.currentSelectedDayIndex = sequenceIndex !== -1 ? sequenceIndex : 0;
}

// 5. Interface Builders & DOM Hydration Components
function renderWeeklyNavigationHeader() {
    const wrapper = document.getElementById("weekly-nav-grid");
    wrapper.innerHTML = "";

    WEEK_INDEX_MAP.forEach((day, idx) => {
        const isSelected = idx === userWorkspaceState.currentSelectedDayIndex;
        const dayTasksArray = userWorkspaceState.historicalPerformanceLog[day] || [];
        
        // Calculate daily completeness percentage
        const totalPossibleWeight = PROTOCOL_STRUCTURE.reduce((acc, sec) => acc + sec.items.reduce((sAcc, item) => sAcc + item.weight, 0), 0);
        const accumulatedScoreWeight = PROTOCOL_STRUCTURE.reduce((acc, sec) => {
            return acc + sec.items.reduce((sAcc, item) => {
                return sAcc + (dayTasksArray.includes(item.id) ? item.weight : 0);
            }, 0);
        }, 0);
        
        const dayPercentage = Math.round((accumulatedScoreWeight / totalPossibleWeight) * 100) || 0;
        const isComplete = dayPercentage >= 85;

        const cell = document.createElement("div");
        cell.className = `day-node ${isSelected ? 'active' : ''} ${isComplete ? 'complete' : ''}`;
        cell.innerHTML = `
            <span class="day-name">${day.substring(0, 3)}</span>
            <div class="day-status-dot"></div>
        `;
        
        cell.addEventListener("click", () => {
            userWorkspaceState.currentSelectedDayIndex = idx;
            saveStateToLocalDatabase();
            renderWeeklyNavigationHeader();
            renderInteractiveActiveWorkspace();
            calculateAppMetricsEngine();
        });
        
        wrapper.appendChild(cell);
    });
}

function renderInteractiveActiveWorkspace() {
    const container = document.getElementById("routine-tasks-container");
    container.innerHTML = "";

    const activeDayString = WEEK_INDEX_MAP[userWorkspaceState.currentSelectedDayIndex];
    document.getElementById("current-date-string").innerText = `${activeDayString} Overview`;
    
    const activeCheckedStateArray = userWorkspaceState.historicalPerformanceLog[activeDayString] || [];

    PROTOCOL_STRUCTURE.forEach(section => {
        const blockElement = document.createElement("div");
        blockElement.className = "routine-section";
        blockElement.innerHTML = `<h3 class="section-heading">${section.section}</h3>`;

        section.items.forEach(item => {
            const isChecked = activeCheckedStateArray.includes(item.id);
            const card = document.createElement("div");
            card.className = `task-card ${isChecked ? 'checked' : ''}`;
            card.innerHTML = `
                <div class="task-info-side">
                    <div class="checkbox-box">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <div class="task-details">
                        <span class="task-name">${item.name}</span>
                        <span class="task-time">${item.time}</span>
                    </div>
                </div>
            `;

            card.addEventListener("click", () => toggleTaskExecutionState(item.id, card));
            blockElement.appendChild(card);
        });

        container.appendChild(blockElement);
    });
}

// 6. State Mutation & Business Logic Processing Units
function toggleTaskExecutionState(id, cardNode) {
    const activeDayString = WEEK_INDEX_MAP[userWorkspaceState.currentSelectedDayIndex];
    if (!userWorkspaceState.historicalPerformanceLog[activeDayString]) {
        userWorkspaceState.historicalPerformanceLog[activeDayString] = [];
    }

    let activeArray = userWorkspaceState.historicalPerformanceLog[activeDayString];
    const locatorIndex = activeArray.indexOf(id);

    if (locatorIndex > -1) {
        activeArray.splice(locatorIndex, 1);
        cardNode.classList.remove("checked");
    } else {
        activeArray.push(id);
        cardNode.classList.add("checked");
    }

    saveStateToLocalDatabase();
    calculateAppMetricsEngine();
    updateLiveWeeklyMiniAnalyticsChart();
}

function calculateAppMetricsEngine() {
    const activeDayString = WEEK_INDEX_MAP[userWorkspaceState.currentSelectedDayIndex];
    const activeCheckedStateArray = userWorkspaceState.historicalPerformanceLog[activeDayString] || [];

    let calculatedProductiveHours = 0;
    let totalTargetPrayers = 0;
    let checkedPrayersCount = 0;
    let totalTargetWorkBlocks = 0;
    let checkedWorkBlocksCount = 0;

    let aggregateAccumulatedScore = 0;
    let totalPossibleScoreWeight = 0;

    PROTOCOL_STRUCTURE.forEach(section => {
        section.items.forEach(item => {
            totalPossibleScoreWeight += item.weight;
            const isChecked = activeCheckedStateArray.includes(item.id);

            if (isChecked) {
                aggregateAccumulatedScore += item.weight;
            }

            if (item.type === "work") {
                totalTargetWorkBlocks++;
                if (isChecked) {
                    calculatedProductiveHours += item.value;
                    checkedWorkBlocksCount++;
                }
            } else if (item.type === "prayer") {
                totalTargetPrayers++;
                if (isChecked) {
                    checkedPrayersCount++;
                }
            }
        });
    });

    // Compute raw metrics
    const finalScore = totalPossibleScoreWeight > 0 ? Math.round((aggregateAccumulatedScore / totalPossibleScoreWeight) * 100) : 0;
    const prayerPercentage = totalTargetPrayers > 0 ? Math.round((checkedPrayersCount / totalTargetPrayers) * 100) : 0;
    const workBlockPercentage = totalTargetWorkBlocks > 0 ? Math.round((checkedWorkBlocksCount / totalTargetWorkBlocks) * 100) : 0;

    // Direct Dom Rendering Tasks
    document.getElementById("daily-score").innerText = finalScore;
    document.getElementById("metric-hours").innerHTML = `${calculatedProductiveHours.toFixed(1)}<span class="metric-unit"> hrs</span>`;
    document.getElementById("metric-prayers").innerHTML = `${prayerPercentage}<span class="metric-unit">%</span>`;
    document.getElementById("metric-work-blocks").innerHTML = `${workBlockPercentage}<span class="metric-unit">%</span>`;

    updateHeroPerformanceVisualizationRing(finalScore);
    updateDynamicMotivationalHeader(finalScore);
    calculateStreakEngine();
    updateLiveWeeklyMiniAnalyticsChart();
}

function updateHeroPerformanceVisualizationRing(score) {
    const ringCircle = document.getElementById("hero-progress-ring");
    const radius = ringCircle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;

    ringCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    const offset = circumference - (score / 100) * circumference;
    ringCircle.style.strokeDashoffset = offset;
}

function updateDynamicMotivationalHeader(score) {
    const badge = document.getElementById("day-rating");
    const labelText = document.getElementById("motivational-banner");

    if (score >= 90) {
        badge.innerText = "Excellent Day";
        badge.className = "rating-badge excellent";
        labelText.innerText = "Masterclass execution! Architecture limits fully matched.";
    } else if (score >= 65) {
        badge.innerText = "Good Day";
        badge.className = "rating-badge";
        labelText.innerText = "Consistent operational velocity. Keep up the high execution cadence.";
    } else {
        badge.innerText = "Needs Improvement";
        badge.className = "rating-badge";
        labelText.innerText = "Velocity dropped. Refactor execution stack and re-align tomorrow.";
    }
}

function calculateStreakEngine() {
    let internalStreakTracker = 0;
    // Iterate sequentially backward through calendar blocks to see consistency threshold completion limits (e.g. scores >= 65)
    for (let i = WEEK_INDEX_MAP.length - 1; i >= 0; i--) {
        const checkedItems = userWorkspaceState.historicalPerformanceLog[WEEK_INDEX_MAP[i]] || [];
        
        let totalWeight = 0;
        let dayScoreWeight = 0;
        PROTOCOL_STRUCTURE.forEach(s => s.items.forEach(item => {
            totalWeight += item.weight;
            if (checkedItems.includes(item.id)) dayScoreWeight += item.weight;
        }));
        
        const score = totalWeight > 0 ? (dayScoreWeight / totalWeight) * 100 : 0;
        if (score >= 65) {
            internalStreakTracker++;
        } else if (i !== userWorkspaceState.currentSelectedDayIndex) {
            // Only break streak if evaluated index historical space is finalized execution window
            break;
        }
    }
    userWorkspaceState.streak = internalStreakTracker;
    document.getElementById("streak-count").innerText = userWorkspaceState.streak;
}

function updateLiveWeeklyMiniAnalyticsChart() {
    const wrapper = document.getElementById("analytics-chart-bar-wrapper");
    wrapper.innerHTML = "";

    let overallSumCalculatedScoreValues = 0;
    let validDaysCounted = 7;

    WEEK_INDEX_MAP.forEach(day => {
        const checkedItems = userWorkspaceState.historicalPerformanceLog[day] || [];
        
        let totalWeight = 0;
        let dayScoreWeight = 0;
        PROTOCOL_STRUCTURE.forEach(s => s.items.forEach(item => {
            totalWeight += item.weight;
            if (checkedItems.includes(item.id)) dayScoreWeight += item.weight;
        }));
        
        const score = totalWeight > 0 ? Math.round((dayScoreWeight / totalWeight) * 100) : 0;
        overallSumCalculatedScoreValues += score;

        const nodeColumn = document.createElement("div");
        nodeColumn.className = "chart-column";
        nodeColumn.innerHTML = `
            <div class="bar-track">
                <div class="bar-fill" style="height: ${score}%"></div>
            </div>
            <span class="chart-day-label">${day.substring(0, 3)}</span>
        `;
        wrapper.appendChild(nodeColumn);
    });

    const weeklyConsistency = Math.round(overallSumCalculatedScoreValues / validDaysCounted);
    document.getElementById("weekly-consistency-score").innerText = `${weeklyConsistency}%`;
    
    // Evaluate Badge Rewards
    const badgeSlot = document.getElementById("achievement-badge-slot");
    badgeSlot.innerHTML = "";
    if (weeklyConsistency >= 85) {
        badgeSlot.innerHTML = `<span class="premium-badge">Elite Tier</span>`;
    } else if (weeklyConsistency >= 60) {
        badgeSlot.innerHTML = `<span class="premium-badge">Consistent</span>`;
    } else {
        badgeSlot.innerHTML = `<span class="premium-badge" style="color:var(--text-muted); border-color:var(--border-color); background:transparent">Baseline</span>`;
    }
}

function setupGlobalThemeHandler() {
    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        themeBtn.innerHTML = isLight 
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.22" x2="5.64" y2="17.78"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></svg>`;
    });
}