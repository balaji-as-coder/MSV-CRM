/* =============================================
   MSV CRM — AI Operations Center (Retell AI)
   ============================================= */

function renderAIOperations(container) {
    const aiCalls = DB.get('ai_calls') || [];
    const activeCalls = aiCalls.filter(c => c.status === 'in_progress');
    const completedCalls = aiCalls.filter(c => c.status === 'completed');

    const totalDuration = completedCalls.reduce((s, c) => s + (c.duration || 0), 0);
    const avgDuration = completedCalls.length ? Math.round(totalDuration / completedCalls.length) : 0;
    const successRate = completedCalls.length ? Math.round((completedCalls.filter(c => c.sentiment === 'positive').length / completedCalls.length) * 100) : 0;

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">AI Operations Center <span class="badge badge-success">Retell AI</span></h1>
                <p class="page-subtitle">Voice Agent Management & Call Analytics</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" onclick="openAIPromptManager()">🧠 Prompt Manager</button>
            </div>
        </div>

        <div class="stats-grid" style="margin-bottom:1.5rem">
            <div class="stat-card">
                <div class="stat-value">${aiCalls.length}</div>
                <div class="stat-label">Total AI Calls</div>
            </div>
            <div class="stat-card">
                <div class="stat-value" style="color:var(--primary-color)">${activeCalls.length}</div>
                <div class="stat-label">Active Calls Now</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${Math.floor(avgDuration/60)}m ${avgDuration%60}s</div>
                <div class="stat-label">Avg Call Duration</div>
            </div>
            <div class="stat-card">
                <div class="stat-value ${successRate > 70 ? 'text-success' : 'text-warning'}">${successRate}%</div>
                <div class="stat-label">Positive Sentiment Rate</div>
            </div>
        </div>

        <div class="ai-layout">
            <!-- Active Calls Monitor -->
            <div class="card ai-active-monitor">
                <div class="card-header">
                    <h3>🔴 Live Calls Monitor</h3>
                </div>
                <div class="card-body p-0">
                    ${activeCalls.length === 0 ? '<div class="empty-state-small">No live calls at the moment.</div>' :
                    `<ul class="ai-live-list">
                        ${activeCalls.map(c => `
                        <li class="ai-live-item">
                            <div class="ai-pulse-dot"></div>
                            <div class="ai-live-info">
                                <strong>${c.customerPhone}</strong>
                                <span>Agent: ${c.agentId}</span>
                            </div>
                            <button class="btn btn-ghost btn-sm" onclick="showToast('Live transcript monitoring started', 'info')">Listen In</button>
                        </li>`).join('')}
                    </ul>`}
                </div>
            </div>

            <!-- Call Logs & Transcripts -->
            <div class="card ai-call-logs" style="grid-column: span 2">
                <div class="card-header">
                    <h3>Call Recordings & Transcripts</h3>
                    <div class="filter-group">
                        <select class="form-select-sm" onchange="showToast('Filter applied', 'info')">
                            <option>All Calls</option>
                            <option>Lead Qualification</option>
                            <option>Payment Follow-up</option>
                            <option>Installation Updates</option>
                        </select>
                    </div>
                </div>
                <div class="card-body p-0">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Call ID</th><th>Type</th><th>Phone / Customer</th>
                                <th>Duration</th><th>Sentiment</th><th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${completedCalls.map(c => `
                            <tr onclick="openCallTranscript('${c.id}')" style="cursor:pointer">
                                <td><code>${c.id.split('_')[1]}</code></td>
                                <td>${c.callType}</td>
                                <td>${c.customerPhone}</td>
                                <td>${Math.floor(c.duration/60)}m ${c.duration%60}s</td>
                                <td><span class="badge badge-${c.sentiment === 'positive' ? 'success' : c.sentiment === 'negative' ? 'danger' : 'warning'}">${c.sentiment}</span></td>
                                <td>${formatDate(c.startTime)}</td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function openCallTranscript(callId) {
    const calls = DB.get('ai_calls') || [];
    const call = calls.find(c => c.id === callId);
    if (!call) return;
    
    openModal(`Call Transcript — ${callId}`,
        `<div class="ai-transcript-modal">
            <div class="ai-audio-player">
                <div class="audio-controls">
                    <button class="btn btn-primary btn-icon" onclick="showToast('Audio playing...', 'info')">▶</button>
                    <div class="audio-progress"><div class="audio-bar" style="width:0%"></div></div>
                    <span>00:00 / ${Math.floor(call.duration/60)}:${String(call.duration%60).padStart(2,'0')}</span>
                </div>
                <div style="margin-top:0.5rem;font-size:0.8rem">
                    <a href="#" onclick="showToast('Downloading recording', 'info')">⬇ Download Recording.mp3</a>
                </div>
            </div>
            
            <div class="ai-call-summary">
                <strong>AI Summary:</strong>
                <p>${call.summary || 'Customer was interested in solar but wants to discuss pricing with their spouse. Scheduled callback for tomorrow.'}</p>
            </div>

            <div class="ai-transcript-box">
                <div class="msg ai"><strong>AI Agent:</strong> Hello, this is Sarah from Mirror Solar Vision. Am I speaking with the homeowner?</div>
                <div class="msg user"><strong>Customer:</strong> Yes, this is Sandeep. What is this about?</div>
                <div class="msg ai"><strong>AI Agent:</strong> Hi Sandeep! We noticed you recently inquired about our solar installation services. I'm calling to see if you had any questions I can answer right now?</div>
                <div class="msg user"><strong>Customer:</strong> Ah yes. I wanted to know the price for a 5kW system with the government subsidy.</div>
                <div class="msg ai"><strong>AI Agent:</strong> Absolutely. For a 5kW system, the total cost before subsidy is approximately ₹2.5 Lakhs. With the PM Surya Ghar subsidy of ₹78,000, your net cost would be around ₹1.72 Lakhs. Would you like me to email you a detailed quotation?</div>
                <div class="msg user"><strong>Customer:</strong> Yes, that sounds good. Please send it over.</div>
                <div class="msg ai"><strong>AI Agent:</strong> I have sent it to your registered email. Have a great day!</div>
            </div>
        </div>`,
        `<button class="btn btn-ghost" onclick="closeModal()">Close</button>`
    );
}

function openAIPromptManager() {
    openModal('AI Prompt & Knowledge Base Manager',
        `<div class="form-grid">
            <div class="form-group full-width">
                <label>Select AI Agent Persona</label>
                <select class="form-select">
                    <option>Lead Qualifier (Sarah)</option>
                    <option>Payment Follow-up (Finance Bot)</option>
                    <option>Customer Support (Tech Bot)</option>
                </select>
            </div>
            <div class="form-group full-width">
                <label>System Prompt (Base Instructions)</label>
                <textarea class="form-input" rows="6">You are Sarah, a polite and professional sales representative for Mirror Solar Vision in India. Your goal is to qualify leads by asking about their average monthly electricity bill and roof space. Always mention the PM Surya Ghar subsidy if they ask about pricing. Do not be pushy.</textarea>
            </div>
            <div class="form-group full-width">
                <label>Dynamic Variables Available</label>
                <div class="ai-variables-list">
                    <code>{{customer_name}}</code> <code>{{electricity_bill}}</code> <code>{{subsidy_amount}}</code> <code>{{city}}</code>
                </div>
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="showToast('Prompt updated successfully to Retell AI', 'success'); closeModal()">Sync to Retell API</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}
