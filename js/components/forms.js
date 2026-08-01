/* =============================================
   MSV CRM — Form Components
   Volume 05: Validation, Forms
   ============================================= */

function renderForm(config) {
    const { fields, data = {}, onSubmit, submitLabel = 'Save' } = config;

    let html = '<div class="form-grid">';
    fields.forEach(field => {
        const value = data[field.key] || field.default || '';
        const required = field.required ? 'required' : '';
        const fullWidth = field.fullWidth ? 'full-width' : '';

        html += `<div class="form-group ${fullWidth}">`;
        html += `<label for="form-${field.key}">${field.label}${field.required ? ' <span style="color:var(--status-error)">*</span>' : ''}</label>`;

        if (field.type === 'select') {
            html += `<select id="form-${field.key}" ${required}>
                <option value="">Select ${field.label}</option>
                ${field.options.map(o => `<option value="${typeof o === 'object' ? o.value : o}" ${value === (typeof o === 'object' ? o.value : o) ? 'selected' : ''}>${typeof o === 'object' ? o.label : o}</option>`).join('')}
            </select>`;
        } else if (field.type === 'textarea') {
            html += `<textarea id="form-${field.key}" placeholder="${field.placeholder || ''}" ${required}>${value}</textarea>`;
        } else {
            html += `<input type="${field.type || 'text'}" id="form-${field.key}" value="${value}" placeholder="${field.placeholder || ''}" ${required}>`;
        }

        if (field.help) html += `<div class="form-help">${field.help}</div>`;
        html += '</div>';
    });
    html += '</div>';
    return html;
}

function getFormData(fields) {
    const data = {};
    fields.forEach(field => {
        const el = document.getElementById(`form-${field.key}`);
        if (el) data[field.key] = el.value;
    });
    return data;
}

function validateForm(fields) {
    let valid = true;
    fields.forEach(field => {
        if (field.required) {
            const el = document.getElementById(`form-${field.key}`);
            if (el && !el.value.trim()) {
                el.style.borderColor = 'var(--status-error)';
                valid = false;
            } else if (el) {
                el.style.borderColor = '';
            }
        }
    });
    return valid;
}

// Lead form fields
const LEAD_FORM_FIELDS = [
    { key: 'name', label: 'Full Name', required: true, placeholder: 'Enter full name' },
    { key: 'phone', label: 'Phone Number', required: true, placeholder: '+91 XXXXX XXXXX' },
    { key: 'email', label: 'Email Address', type: 'email', placeholder: 'email@example.com' },
    { key: 'source', label: 'Lead Source', type: 'select', required: true, options: STANDARDS.leadSources },
    { key: 'address', label: 'Address', placeholder: 'Full address', fullWidth: true },
    { key: 'city', label: 'City', required: true, placeholder: 'City' },
    { key: 'state', label: 'State', type: 'select', required: true, options: STANDARDS.states },
    { key: 'pincode', label: 'Pincode', placeholder: '6-digit pincode' },
    { key: 'systemSize', label: 'System Size', type: 'select', required: true, options: STANDARDS.systemSizes },
    { key: 'roofType', label: 'Roof Type', type: 'select', options: STANDARDS.roofTypes },
    { key: 'monthlyBill', label: 'Monthly Electricity Bill', placeholder: '₹0' },
    { key: 'priority', label: 'Priority', type: 'select', required: true, options: STANDARDS.priorities.map(p => ({value: p.value, label: p.label})) },
    { key: 'notes', label: 'Notes', type: 'textarea', fullWidth: true, placeholder: 'Any additional notes...' }
];

const CUSTOMER_FORM_FIELDS = [
    { key: 'name', label: 'Full Name', required: true },
    { key: 'phone', label: 'Phone', required: true },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'address', label: 'Address', fullWidth: true },
    { key: 'city', label: 'City', required: true },
    { key: 'state', label: 'State', type: 'select', required: true, options: STANDARDS.states },
    { key: 'systemSize', label: 'System Size', type: 'select', options: STANDARDS.systemSizes },
    { key: 'systemType', label: 'System Type', type: 'select', options: STANDARDS.systemTypes }
];

const SERVICE_FORM_FIELDS = [
    { key: 'type', label: 'Service Type', type: 'select', required: true, options: STANDARDS.serviceTypes },
    { key: 'priority', label: 'Priority', type: 'select', required: true, options: STANDARDS.priorities.map(p => ({value: p.value, label: p.label})) },
    { key: 'description', label: 'Description', type: 'textarea', fullWidth: true, required: true, placeholder: 'Describe the issue in detail...' }
];
