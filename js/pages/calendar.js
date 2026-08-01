/* =============================================
   MSV CRM — Calendar (Month/Week/Day views)
   ============================================= */

let calendarDate = new Date();
let calendarView = 'month';

function renderCalendar(container) {
    calendarDate = new Date();
    calendarView = 'month';
    renderCalendarView(container);
}

function renderCalendarView(container) {
    const events = DB.get('calendarEvents') || [];
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const now = new Date();

    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

    const eventTypeColors = {
        site_visit: { bg: '#3b82f620', border: '#3b82f6', label: 'Site Visit' },
        installation: { bg: '#f5974020', border: '#f59e0b', label: 'Installation' },
        inspection: { bg: '#8b5cf620', border: '#8b5cf6', label: 'Inspection' },
        loan_followup: { bg: '#f4375e20', border: '#ec4899', label: 'Loan Follow-up' },
        subsidy: { bg: '#10b98120', border: '#10b981', label: 'Subsidy' },
        other: { bg: '#6b728020', border: '#9ca3af', label: 'Other' }
    };

    function getEventsForDate(dateStr) {
        return events.filter(e => e.date === dateStr);
    }

    function renderMonthView() {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();

        let cells = '';
        // Previous month fill
        for (let i = firstDay - 1; i >= 0; i--) {
            cells += `<div class="cal-cell cal-cell-other"><span class="cal-day-num">${daysInPrevMonth - i}</span></div>`;
        }
        // Current month
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const dayEvents = getEventsForDate(dateStr);
            const isToday = dateStr === now.toISOString().split('T')[0];
            cells += `<div class="cal-cell ${isToday ? 'cal-cell-today' : ''}" onclick="openAddEventModal('${dateStr}')">
                <span class="cal-day-num ${isToday ? 'cal-today-badge' : ''}">${d}</span>
                <div class="cal-events">
                    ${dayEvents.slice(0, 3).map(ev => {
                        const t = eventTypeColors[ev.type] || eventTypeColors.other;
                        return `<div class="cal-event-pill" style="background:${t.bg};border-left:3px solid ${t.border}" 
                                     onclick="event.stopPropagation();openEventDetail('${ev.id}')">
                            ${ev.title}
                        </div>`;
                    }).join('')}
                    ${dayEvents.length > 3 ? `<div class="cal-more-events" onclick="event.stopPropagation()">+${dayEvents.length - 3} more</div>` : ''}
                </div>
            </div>`;
        }
        // Next month fill
        const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
        for (let d = 1; d <= totalCells - firstDay - daysInMonth; d++) {
            cells += `<div class="cal-cell cal-cell-other"><span class="cal-day-num">${d}</span></div>`;
        }
        return `
            <div class="cal-grid-header">
                ${dayNames.map(d => `<div class="cal-header-cell">${d}</div>`).join('')}
            </div>
            <div class="cal-grid-month">${cells}</div>`;
    }

    function renderWeekView() {
        const startOfWeek = new Date(calendarDate);
        startOfWeek.setDate(calendarDate.getDate() - calendarDate.getDay());
        const hours = Array.from({length: 13}, (_, i) => i + 7); // 7am - 7pm

        let cols = '';
        for (let d = 0; d < 7; d++) {
            const day = new Date(startOfWeek);
            day.setDate(startOfWeek.getDate() + d);
            const dateStr = day.toISOString().split('T')[0];
            const dayEvents = getEventsForDate(dateStr);
            const isToday = dateStr === now.toISOString().split('T')[0];
            cols += `<div class="cal-week-col ${isToday ? 'cal-week-today' : ''}">
                <div class="cal-week-header">
                    <span class="cal-week-day">${dayNames[d]}</span>
                    <span class="cal-week-date ${isToday ? 'cal-today-badge' : ''}">${day.getDate()}</span>
                </div>
                <div class="cal-week-body">
                    ${dayEvents.map(ev => {
                        const t = eventTypeColors[ev.type] || eventTypeColors.other;
                        const startH = parseInt(ev.startTime?.split(':')[0]) || 9;
                        const top = (startH - 7) * 60;
                        const dur = 60;
                        return `<div class="cal-week-event" style="top:${top}px;height:${dur}px;background:${t.bg};border-left:3px solid ${t.border}"
                                     onclick="openEventDetail('${ev.id}')">
                            <strong>${ev.startTime}</strong><br>${ev.title}
                        </div>`;
                    }).join('')}
                    ${hours.map(h => `<div class="cal-week-hour-line" style="top:${(h-7)*60}px"><span>${h}:00</span></div>`).join('')}
                </div>
            </div>`;
        }
        return `<div class="cal-week-grid">${cols}</div>`;
    }

    function renderDayView() {
        const dateStr = calendarDate.toISOString().split('T')[0];
        const dayEvents = getEventsForDate(dateStr).sort((a,b) => (a.startTime||'').localeCompare(b.startTime||''));
        const hours = Array.from({length: 13}, (_, i) => i + 7);
        return `
        <div class="cal-day-view">
            <div class="cal-day-header">
                <h2>${calendarDate.toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</h2>
                <button class="btn btn-primary btn-sm" onclick="openAddEventModal('${dateStr}')">+ Add Event</button>
            </div>
            <div class="cal-day-body">
                ${dayEvents.length === 0 ? `<div class="cal-day-empty">No events for this day. <a href="#" onclick="openAddEventModal('${dateStr}'); return false;">Add one?</a></div>` : ''}
                ${dayEvents.map(ev => {
                    const t = eventTypeColors[ev.type] || eventTypeColors.other;
                    return `<div class="cal-day-event" style="background:${t.bg};border-left:4px solid ${t.border}">
                        <div class="cal-day-event-time">${ev.startTime} – ${ev.endTime}</div>
                        <div class="cal-day-event-title">${ev.title}</div>
                        <div class="cal-day-event-notes">${ev.notes || ''}</div>
                        <div class="cal-day-event-actions">
                            <span class="badge" style="background:${t.bg};color:${t.border};border:1px solid ${t.border}40">${t.label}</span>
                        </div>
                    </div>`;
                }).join('')}
                <div class="cal-day-hours">
                    ${hours.map(h => `<div class="cal-day-hour"><span>${h}:00</span><div class="cal-day-hour-line"></div></div>`).join('')}
                </div>
            </div>
        </div>`;
    }

    // Legend
    const legend = Object.entries(eventTypeColors).map(([key, val]) =>
        `<div class="cal-legend-item"><div class="cal-legend-dot" style="background:${val.border}"></div><span>${val.label}</span></div>`
    ).join('');

    // Today's events summary
    const todayStr = now.toISOString().split('T')[0];
    const todayEvents = events.filter(e => e.date === todayStr);

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Calendar</h1>
                <p class="page-subtitle">${events.length} events this month</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" onclick="openAddEventModal('')">+ Add Event</button>
            </div>
        </div>

        ${todayEvents.length > 0 ? `
        <div class="cal-today-banner">
            <strong>📅 Today:</strong>
            ${todayEvents.map(e => `<span class="cal-today-pill">${e.startTime} ${e.title}</span>`).join('')}
        </div>` : ''}

        <div class="card">
            <div class="cal-toolbar">
                <div class="cal-nav">
                    <button class="btn btn-ghost btn-sm" onclick="calNavPrev()">‹ Prev</button>
                    <span class="cal-current">${monthNames[month]} ${year}</span>
                    <button class="btn btn-ghost btn-sm" onclick="calNavNext()">Next ›</button>
                    <button class="btn btn-ghost btn-sm" onclick="calGoToday()">Today</button>
                </div>
                <div class="cal-views">
                    <button class="cal-view-btn ${calendarView === 'month' ? 'active' : ''}" onclick="setCalView('month')">Month</button>
                    <button class="cal-view-btn ${calendarView === 'week' ? 'active' : ''}" onclick="setCalView('week')">Week</button>
                    <button class="cal-view-btn ${calendarView === 'day' ? 'active' : ''}" onclick="setCalView('day')">Day</button>
                </div>
            </div>
            <div class="cal-legend">${legend}</div>
            <div id="cal-main">
                ${calendarView === 'month' ? renderMonthView() : calendarView === 'week' ? renderWeekView() : renderDayView()}
            </div>
        </div>
    `;
}

function setCalView(view) {
    calendarView = view;
    renderCalendarView(document.getElementById('page-content'));
}

function calNavPrev() {
    if (calendarView === 'month') calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
    else if (calendarView === 'week') calendarDate = new Date(calendarDate.getTime() - 7 * 86400000);
    else calendarDate = new Date(calendarDate.getTime() - 86400000);
    renderCalendarView(document.getElementById('page-content'));
}

function calNavNext() {
    if (calendarView === 'month') calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
    else if (calendarView === 'week') calendarDate = new Date(calendarDate.getTime() + 7 * 86400000);
    else calendarDate = new Date(calendarDate.getTime() + 86400000);
    renderCalendarView(document.getElementById('page-content'));
}

function calGoToday() {
    calendarDate = new Date();
    renderCalendarView(document.getElementById('page-content'));
}

function openEventDetail(eventId) {
    const events = DB.get('calendarEvents') || [];
    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    const eventTypeColors = { site_visit: '#3b82f6', installation: '#f59e0b', inspection: '#8b5cf6', loan_followup: '#ec4899', subsidy: '#10b981', other: '#9ca3af' };
    openModal(ev.title,
        `<div class="event-detail">
            <div class="event-detail-row"><span>📅 Date</span><strong>${formatDate(ev.date)}</strong></div>
            <div class="event-detail-row"><span>🕐 Time</span><strong>${ev.startTime} – ${ev.endTime}</strong></div>
            <div class="event-detail-row"><span>🏷️ Type</span><span class="badge" style="background:${eventTypeColors[ev.type] || '#9ca3af'}30;color:${eventTypeColors[ev.type] || '#9ca3af'}">${ev.type.replace('_',' ')}</span></div>
            ${ev.projectId ? `<div class="event-detail-row"><span>📋 Project</span><strong>${ev.projectId}</strong></div>` : ''}
            ${ev.notes ? `<div class="event-detail-row"><span>📝 Notes</span><p>${ev.notes}</p></div>` : ''}
        </div>`,
        `<button class="btn btn-danger btn-sm" onclick="deleteCalendarEvent('${ev.id}')">Delete Event</button>
         <button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}

function openAddEventModal(dateStr) {
    const projects = DB.get('projects').slice(0, 20);
    openModal('Add Calendar Event',
        `<div class="form-grid">
            <div class="form-group full-width">
                <label>Title *</label>
                <input type="text" class="form-input" id="ev-title" placeholder="e.g. Site Visit — Customer Name">
            </div>
            <div class="form-group">
                <label>Event Type</label>
                <select class="form-select" id="ev-type">
                    <option value="site_visit">Site Visit</option>
                    <option value="installation">Installation</option>
                    <option value="inspection">Inspection</option>
                    <option value="loan_followup">Loan Follow-up</option>
                    <option value="subsidy">Subsidy</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Date *</label>
                <input type="date" class="form-input" id="ev-date" value="${dateStr || new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>Start Time</label>
                <input type="time" class="form-input" id="ev-start" value="09:00">
            </div>
            <div class="form-group">
                <label>End Time</label>
                <input type="time" class="form-input" id="ev-end" value="10:00">
            </div>
            <div class="form-group full-width">
                <label>Link to Project (optional)</label>
                <select class="form-select" id="ev-project">
                    <option value="">— None —</option>
                    ${projects.map(p => `<option value="${p.id}">${p.customerName}</option>`).join('')}
                </select>
            </div>
            <div class="form-group full-width">
                <label>Notes</label>
                <textarea class="form-input" id="ev-notes" rows="3"></textarea>
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="saveCalendarEvent()">Save Event</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}

function saveCalendarEvent() {
    const title = document.getElementById('ev-title').value.trim();
    if (!title) { showToast('Title is required', 'error'); return; }
    const user = getCurrentUser();
    const events = DB.get('calendarEvents') || [];
    events.push({
        id: DB.generateId('CAL'),
        title,
        type: document.getElementById('ev-type').value,
        date: document.getElementById('ev-date').value,
        startTime: document.getElementById('ev-start').value,
        endTime: document.getElementById('ev-end').value,
        projectId: document.getElementById('ev-project').value || null,
        notes: document.getElementById('ev-notes').value,
        createdBy: user?.id
    });
    DB.set('calendarEvents', events);
    closeModal();
    showToast('Event added to calendar!', 'success');
    renderCalendarView(document.getElementById('page-content'));
}

function deleteCalendarEvent(eventId) {
    const events = DB.get('calendarEvents') || [];
    DB.set('calendarEvents', events.filter(e => e.id !== eventId));
    closeModal();
    showToast('Event deleted', 'info');
    renderCalendarView(document.getElementById('page-content'));
}
