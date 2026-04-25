/* ============================================
   HRM Portal — Common Utilities
   Shared functions for all pages
   ============================================ */

// ========================================
// TOAST NOTIFICATION (GLOBAL)
// Must be outside DOMContentLoaded since page
// scripts call showToast before DOM is ready
// ========================================
window.showToast = function (message, type = 'info') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon material-icons-outlined">${type === 'success' ? 'check_circle' :
            type === 'error' ? 'error' :
                type === 'warning' ? 'warning' : 'info'
        }</span>
        <span class="toast-message">${message}</span>
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => { toast.classList.add('toast-show'); });
    setTimeout(() => {
        toast.classList.remove('toast-show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Inject toast CSS
(function () {
    if (document.getElementById('toastStyles')) return;
    const style = document.createElement('style');
    style.id = 'toastStyles';
    style.textContent = `
        .toast-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 14px 20px;
            border-radius: 12px;
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            font-weight: 500;
            color: #fff;
            z-index: 10000;
            transform: translateX(120%);
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 8px 24px rgba(0,0,0,0.15);
            max-width: 400px;
        }
        .toast-show { transform: translateX(0); }
        .toast-success { background: #2d7a3a; }
        .toast-error { background: #c44040; }
        .toast-warning { background: #c4842d; }
        .toast-info { background: #5a2d3a; }
        .toast-icon { font-size: 20px; }
        .toast-message { flex: 1; }
    `;
    document.head.appendChild(style);
})();

// ========================================
// HRM NAMESPACE — Shared utilities
// ========================================
window.HRM = window.HRM || {};

// ========================================
// MODAL SYSTEM
// ========================================
HRM._modalOverlay = null;

HRM.modal = function (options) {
    this.closeModal();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
        <div class="modal-card modal-card--${options.size || 'md'}">
            <div class="modal-header">
                <h3 class="modal-title">${options.title || ''}</h3>
                <button class="modal-close" id="modalCloseBtn" aria-label="Đóng"><span class="material-icons-outlined">close</span></button>
            </div>
            <div class="modal-body">${options.content || ''}</div>
            ${options.type !== 'detail' ? `
            <div class="modal-footer">
                <button class="modal-btn modal-btn--secondary" id="modalCancelBtn">${options.cancelText || 'Hủy'}</button>
                <button class="modal-btn modal-btn--primary ${options.type === 'danger' ? 'modal-btn--danger' : ''}" id="modalConfirmBtn">${options.confirmText || 'Xác nhận'}</button>
            </div>` : ''}
        </div>
    `;
    document.body.appendChild(overlay);
    this._modalOverlay = overlay;
    requestAnimationFrame(() => overlay.classList.add('modal-overlay--active'));

    overlay.querySelector('#modalCloseBtn').addEventListener('click', () => this.closeModal());
    const cancelBtn = overlay.querySelector('#modalCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', () => { if (options.onCancel) options.onCancel(); this.closeModal(); });
    const confirmBtn = overlay.querySelector('#modalConfirmBtn');
    if (confirmBtn) confirmBtn.addEventListener('click', () => { if (options.onConfirm) options.onConfirm(); });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.closeModal(); });
    return overlay;
};

HRM.closeModal = function () {
    if (this._modalOverlay) {
        this._modalOverlay.classList.remove('modal-overlay--active');
        setTimeout(() => { if (this._modalOverlay) { this._modalOverlay.remove(); this._modalOverlay = null; } }, 200);
    }
};

HRM.confirm = function (title, message, onConfirm) {
    this.modal({
        title,
        content: `<p style="color:var(--n-600);line-height:1.7">${message}</p>`,
        type: 'danger',
        confirmText: 'Xác nhận',
        cancelText: 'Hủy bỏ',
        onConfirm() { onConfirm(); HRM.closeModal(); }
    });
};

// ========================================
// PAGINATION
// ========================================
HRM.paginate = function (data, page = 1, perPage = 10) {
    const total = data.length;
    const totalPages = Math.ceil(total / perPage);
    page = Math.max(1, Math.min(page, totalPages || 1));
    const start = (page - 1) * perPage;
    const items = data.slice(start, start + perPage);
    return { items, page, perPage, total, totalPages, start: start + 1, end: Math.min(start + perPage, total) };
};

HRM.renderPagination = function (container, pagination, onPageChange) {
    const { page, totalPages, start, end, total } = pagination;
    let btns = '';
    btns += `<button class="pagination-btn" ${page <= 1 ? 'disabled' : ''} data-page="${page - 1}" aria-label="Trang trước"><span class="material-icons-outlined">chevron_left</span></button>`;
    const range = this._getPaginationRange(page, totalPages);
    range.forEach(p => {
        if (p === '...') btns += `<button class="pagination-btn" disabled>...</button>`;
        else btns += `<button class="pagination-btn ${p === page ? 'active' : ''}" data-page="${p}">${p}</button>`;
    });
    btns += `<button class="pagination-btn" ${page >= totalPages ? 'disabled' : ''} data-page="${page + 1}" aria-label="Trang sau"><span class="material-icons-outlined">chevron_right</span></button>`;
    container.innerHTML = `
        <span class="pagination-info">Hiển thị ${start}-${end} của ${total} bản ghi</span>
        <div class="pagination-controls">${btns}</div>`;
    container.querySelectorAll('.pagination-btn[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const p = parseInt(btn.dataset.page);
            if (!isNaN(p) && p >= 1 && p <= totalPages) onPageChange(p);
        });
    });
};

HRM._getPaginationRange = function (current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    if (current <= 3) return [1, 2, 3, 4, '...', total];
    if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total];
    return [1, '...', current - 1, current, current + 1, '...', total];
};

// ========================================
// SEARCH & FILTER
// ========================================
HRM.filterData = function (data, searchTerm = '', filters = {}, searchFields = []) {
    let result = [...data];
    if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase().trim();
        result = result.filter(item =>
            searchFields.some(f => item[f] && String(item[f]).toLowerCase().includes(q))
        );
    }
    Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== 'all') {
            result = result.filter(item => item[key] === value);
        }
    });
    return result;
};

HRM.sortData = function (data, field, direction = 'asc') {
    if (!field) return data;
    return [...data].sort((a, b) => {
        let va = a[field], vb = b[field];
        if (typeof va === 'string') { va = va.toLowerCase(); vb = (vb || '').toLowerCase(); }
        if (va < vb) return direction === 'asc' ? -1 : 1;
        if (va > vb) return direction === 'asc' ? 1 : -1;
        return 0;
    });
};

// ========================================
// CSV EXPORT
// ========================================
HRM.exportCSV = function (data, filename, columns) {
    const header = columns.map(c => c.label).join(',');
    const rows = data.map(item =>
        columns.map(c => {
            let val = item[c.key] ?? '';
            if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) val = `"${val.replace(/"/g, '""')}"`;
            return val;
        }).join(',')
    );
    const csv = '\uFEFF' + header + '\n' + rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast(`Đã xuất ${filename}`, 'success');
};

// ========================================
// SKELETON LOADING
// ========================================
HRM.showSkeleton = function (container, count = 4, type = 'card') {
    let html = '';
    if (type === 'card') {
        html = `<div class="stat-cards">${Array(count).fill('').map(() => `
            <div class="skeleton-card"><div class="skeleton-line skeleton-line--sm"></div><div class="skeleton-line skeleton-line--lg"></div><div class="skeleton-line skeleton-line--md"></div></div>
        `).join('')}</div>`;
    } else if (type === 'table') {
        html = `<div class="skeleton-table">${Array(count).fill('').map(() => `
            <div class="skeleton-row"><div class="skeleton-cell"></div><div class="skeleton-cell"></div><div class="skeleton-cell"></div><div class="skeleton-cell"></div></div>
        `).join('')}</div>`;
    }
    container.innerHTML = html;
};

HRM.hideSkeleton = function (container) {
    container.querySelectorAll('.skeleton-card,.skeleton-table').forEach(el => el.remove());
};

// ========================================
// EMPTY STATE
// ========================================
HRM.showEmpty = function (container, message = 'Không có dữ liệu', icon = 'inbox') {
    container.innerHTML = `
        <div class="empty-state">
            <span class="empty-state-icon material-icons-outlined">${icon}</span>
            <h3>Không tìm thấy kết quả</h3>
            <p>${message}</p>
        </div>`;
};

// ========================================
// FORM VALIDATION
// ========================================
HRM.validateForm = function (formEl, rules) {
    const errors = {};
    formEl.querySelectorAll('.form-error').forEach(el => el.remove());
    formEl.querySelectorAll('.input-wrapper--error,.modal-form-group--error').forEach(el => {
        el.classList.remove('input-wrapper--error');
        el.classList.remove('modal-form-group--error');
    });

    Object.entries(rules).forEach(([name, rule]) => {
        const input = formEl.querySelector(`[name="${name}"]`);
        if (!input) return;
        const val = input.value.trim();
        if (rule.required && !val) errors[name] = rule.requiredMsg || 'Trường này là bắt buộc';
        else if (rule.minLength && val.length < rule.minLength) errors[name] = `Tối thiểu ${rule.minLength} ký tự`;
        else if (rule.pattern && !rule.pattern.test(val)) errors[name] = rule.patternMsg || 'Giá trị không hợp lệ';
        else if (rule.custom) { const msg = rule.custom(val); if (msg) errors[name] = msg; }
    });

    Object.entries(errors).forEach(([name, msg]) => {
        const input = formEl.querySelector(`[name="${name}"]`);
        if (input) {
            const wrapper = input.closest('.input-wrapper') || input.closest('.modal-form-group') || input.closest('.form-group');
            if (wrapper) {
                wrapper.classList.add(wrapper.classList.contains('modal-form-group') ? 'modal-form-group--error' : 'input-wrapper--error');
            }
            const errEl = document.createElement('span');
            errEl.className = 'form-error';
            errEl.textContent = msg;
            const group = input.closest('.modal-form-group') || input.closest('.form-group');
            if (group) group.appendChild(errEl);
        }
    });
    return Object.keys(errors).length === 0;
};

// ========================================
// UTILITIES
// ========================================
HRM.formatCurrency = function (num) {
    if (!num && num !== 0) return '0';
    return new Intl.NumberFormat('vi-VN').format(num);
};

HRM.formatDate = function (dateStr) {
    if (!dateStr) return '--';
    const d = new Date(dateStr);
    return d.toLocaleDateString('vi-VN');
};

HRM.timeAgo = function (dateStr) {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now - d;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Vừa xong';
    if (mins < 60) return `${mins} phút trước`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} giờ trước`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} ngày trước`;
    return HRM.formatDate(dateStr);
};

HRM.generateId = function (prefix) {
    return `${prefix}-${String(Date.now()).slice(-6)}`;
};

// ========================================
// ROLE-BASED UI
// ========================================
HRM.getRole = function () {
    const session = typeof Auth !== 'undefined' ? Auth.getSession() : null;
    if (!session) return 'admin';
    const r = (session.role || '').toLowerCase();
    if (r.includes('admin')) return 'admin';
    if (r.includes('hr') || r.includes('nhân sự')) return 'hr';
    return 'employee';
};

HRM.applyRoleUI = function () {
    const role = this.getRole();
    document.querySelectorAll('[data-role]').forEach(el => {
        const allowed = el.dataset.role;
        let visible = false;
        if (allowed.startsWith('!')) {
            visible = !allowed.substring(1).split(',').includes(role);
        } else {
            visible = allowed.split(',').includes(role);
        }
        el.style.display = visible ? '' : 'none';
    });

    if (role === 'employee') {
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(link => {
            const href = link.getAttribute('href') || '';
            if (['nhanvien.html', 'phongban.html', 'luongbong.html', 'baocao.html'].some(h => href.includes(h))) {
                link.style.display = 'none';
            }
        });
        document.querySelectorAll('.sidebar-bottom .nav-item').forEach(link => {
            const href = link.getAttribute('href') || '';
            if (href.includes('caidat.html')) link.style.display = 'none';
        });
    }
};
