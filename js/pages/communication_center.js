/* =============================================
   MSV CRM — Communication Center
   ============================================= */

function renderCommunicationCenter(container) {
    const customers = DB.get('customers') || [];
    const leads = DB.get('leads') || [];
    
    // Create a mock inbox list from customers and leads
    const inbox = [
        ...customers.slice(0, 5).map(c => ({ id: c.id, name: c.name, phone: c.phone, type: 'customer', platform: 'whatsapp', lastMsg: 'I have paid the advance amount.', time: '10:30 AM', unread: 1 })),
        ...leads.slice(0, 5).map(l => ({ id: l.id, name: l.name, phone: l.phone, type: 'lead', platform: 'sms', lastMsg: 'When can you schedule the site visit?', time: 'Yesterday', unread: 0 }))
    ];

    container.innerHTML = `
        <div class="page-header">
            <div class="page-header-left">
                <h1 class="page-title">Communication Center</h1>
                <p class="page-subtitle">Unified Inbox (WhatsApp, SMS, Email)</p>
            </div>
            <div class="page-header-actions">
                <button class="btn btn-primary" onclick="openBulkMessageModal()">📢 Bulk Broadcast</button>
            </div>
        </div>

        <div class="chat-layout">
            <!-- Inbox List -->
            <div class="chat-sidebar">
                <div class="chat-search">
                    <input type="text" class="form-input" placeholder="Search chats...">
                </div>
                <div class="chat-list">
                    ${inbox.map((chat, i) => `
                    <div class="chat-item ${i === 0 ? 'active' : ''}" onclick="switchChat(this, '${chat.name}', '${chat.platform}')">
                        <div class="chat-avatar">${getInitials(chat.name)}</div>
                        <div class="chat-info">
                            <div class="chat-name">
                                <strong>${chat.name}</strong>
                                <span class="chat-time">${chat.time}</span>
                            </div>
                            <div class="chat-preview">
                                <span>
                                    ${chat.platform === 'whatsapp' ? '<span style="color:#25D366">💬</span>' : '📱'} 
                                    ${chat.lastMsg}
                                </span>
                                ${chat.unread > 0 ? `<span class="chat-unread">${chat.unread}</span>` : ''}
                            </div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>

            <!-- Chat Window -->
            <div class="chat-main">
                <div class="chat-header">
                    <div style="display:flex;align-items:center;gap:1rem">
                        <div class="chat-avatar" id="active-chat-avatar">${getInitials(inbox[0].name)}</div>
                        <div>
                            <h3 style="margin:0" id="active-chat-name">${inbox[0].name}</h3>
                            <span class="badge" style="background:#25D36620;color:#25D366" id="active-chat-platform">WhatsApp</span>
                        </div>
                    </div>
                    <div>
                        <button class="btn btn-ghost btn-sm" onclick="showToast('Calling...', 'info')">📞 Call</button>
                        <button class="btn btn-ghost btn-sm" onclick="navigateTo('projects')">📁 View Project</button>
                    </div>
                </div>
                
                <div class="chat-messages" id="chat-messages">
                    <div class="chat-date-divider">Today</div>
                    
                    <div class="chat-msg received">
                        <div class="msg-bubble">Hi, I wanted to know the status of my solar installation.</div>
                        <div class="msg-time">09:15 AM</div>
                    </div>
                    
                    <div class="chat-msg sent">
                        <div class="msg-bubble">Hello! The foundation work was completed yesterday. The structure mounting team will arrive tomorrow morning.</div>
                        <div class="msg-time">09:30 AM <span class="msg-read">✓✓</span></div>
                    </div>
                    
                    <div class="chat-msg received">
                        <div class="msg-bubble">${inbox[0].lastMsg}</div>
                        <div class="msg-time">${inbox[0].time}</div>
                    </div>
                </div>

                <div class="chat-input-area">
                    <button class="btn btn-ghost btn-icon">📎</button>
                    <input type="text" class="form-input" id="chat-input" placeholder="Type a message... (Press Enter to send)" onkeypress="handleChatEnter(event)">
                    <button class="btn btn-primary btn-icon" onclick="sendChatMessage()">➤</button>
                </div>
            </div>
        </div>
    `;
}

function switchChat(elem, name, platform) {
    document.querySelectorAll('.chat-item').forEach(el => el.classList.remove('active'));
    elem.classList.add('active');
    document.getElementById('active-chat-name').textContent = name;
    document.getElementById('active-chat-avatar').textContent = getInitials(name);
    
    const platBadge = document.getElementById('active-chat-platform');
    if (platform === 'whatsapp') {
        platBadge.textContent = 'WhatsApp';
        platBadge.style.background = '#25D36620';
        platBadge.style.color = '#25D366';
    } else {
        platBadge.textContent = 'SMS';
        platBadge.style.background = '#3b82f620';
        platBadge.style.color = '#3b82f6';
    }

    // Clear messages for demo
    document.getElementById('chat-messages').innerHTML = `
        <div class="chat-date-divider">Just Now</div>
        <div class="chat-msg received">
            <div class="msg-bubble">Hey!</div>
            <div class="msg-time">Now</div>
        </div>
    `;
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const container = document.getElementById('chat-messages');
    container.innerHTML += `
        <div class="chat-msg sent">
            <div class="msg-bubble">${msg}</div>
            <div class="msg-time">Now <span class="msg-read">✓</span></div>
        </div>
    `;
    input.value = '';
    container.scrollTop = container.scrollHeight;
}

function handleChatEnter(e) {
    if (e.key === 'Enter') sendChatMessage();
}

function openBulkMessageModal() {
    openModal('New Broadcast Campaign',
        `<div class="form-grid">
            <div class="form-group full-width">
                <label>Campaign Name</label>
                <input type="text" class="form-input" placeholder="e.g. Diwali Offer Blast">
            </div>
            <div class="form-group">
                <label>Platform</label>
                <select class="form-select">
                    <option>WhatsApp (via n8n/WATI)</option>
                    <option>SMS (via Twilio/Msg91)</option>
                    <option>Email (via SendGrid)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Target Audience</label>
                <select class="form-select">
                    <option>All New Leads</option>
                    <option>Completed Customers</option>
                    <option>Pending Loan Approvals</option>
                    <option>Custom Segment</option>
                </select>
            </div>
            <div class="form-group full-width">
                <label>Message Template</label>
                <textarea class="form-input" rows="4" placeholder="Dear {{name}}, special offer for you..."></textarea>
            </div>
        </div>`,
        `<button class="btn btn-primary" onclick="showToast('Campaign scheduled for sending', 'success'); closeModal()">Send Broadcast</button>
         <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>`
    );
}
