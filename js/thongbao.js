/* ============================================
   HRM Portal — Notifications Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();
    let notifications = [...MOCK_DATA.notifications];
    let activeFilter = 'all';
    let searchTerm = '';

    function getFiltered() {
        let data = [...notifications];
        if (activeFilter === 'unread') data = data.filter(n => !n.isRead);
        else if (activeFilter !== 'all') data = data.filter(n => n.type === activeFilter);
        if (searchTerm) data = data.filter(n => n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.body.toLowerCase().includes(searchTerm.toLowerCase()));
        return data;
    }

    function render() {
        const filtered = getFiltered();
        const list = document.getElementById('notifList');
        if (!list) return;

        if (filtered.length === 0) {
            list.innerHTML = `<div class="empty-state"><span class="empty-state-icon material-icons-outlined">notifications_off</span><h3>Không có thông báo</h3><p>Chưa có thông báo nào trong mục này.</p></div>`;
        } else {
            list.innerHTML = filtered.map(n => `
                <div class="notif-card ${!n.isRead ? 'notif-card--unread' : ''}" data-id="${n.id}">
                    <div class="notif-card-icon" style="background:${n.iconBg}">
                        <span class="material-icons-outlined" style="color:${n.iconColor}">${n.icon}</span>
                    </div>
                    <div class="notif-card-body">
                        <h4>${n.title}</h4>
                        <p>${n.body}</p>
                    </div>
                    <div class="notif-card-actions">
                        <span class="notif-card-time">${HRM.timeAgo(n.createdAt)}</span>
                        <div style="display:flex;gap:4px;margin-top:6px">
                            <button class="table-action-btn" onclick="window.toggleRead('${n.id}')" title="${n.isRead ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc'}" aria-label="${n.isRead ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc'}">
                                <span class="material-icons-outlined" style="font-size:16px">${n.isRead ? 'mark_email_unread' : 'mark_email_read'}</span>
                            </button>
                            <button class="table-action-btn" onclick="window.deleteNotif('${n.id}')" title="Xóa" aria-label="Xóa">
                                <span class="material-icons-outlined" style="font-size:16px">delete</span>
                            </button>
                        </div>
                    </div>
                </div>`).join('');
        }
        const unreadCount = document.getElementById('unreadCount');
        if (unreadCount) unreadCount.textContent = notifications.filter(n => !n.isRead).length;
    }

    // Tab filtering
    document.getElementById('notifTabs')?.addEventListener('click', (e) => {
        const tab = e.target.closest('.notif-tab');
        if (!tab) return;
        document.querySelectorAll('.notif-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeFilter = tab.dataset.filter;
        render();
    });

    // Search
    document.getElementById('searchNotif')?.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        render();
    });

    // Toggle read
    window.toggleRead = function (id) {
        const n = notifications.find(x => x.id === id);
        if (n) { n.isRead = !n.isRead; render(); }
    };

    // Delete
    window.deleteNotif = function (id) {
        const n = notifications.find(x => x.id === id);
        if (!n) return;
        HRM.confirm('Xóa thông báo', `Xóa thông báo "<strong>${n.title}</strong>"?`, () => {
            notifications = notifications.filter(x => x.id !== id);
            render(); showToast('Đã xóa thông báo', 'success');
        });
    };

    // Mark all read
    document.getElementById('btnMarkAll')?.addEventListener('click', () => {
        notifications.forEach(n => { n.isRead = true; });
        render(); showToast('Đã đánh dấu tất cả đã đọc', 'success');
    });

    // Create notification
    document.getElementById('btnAddNotif')?.addEventListener('click', () => {
        HRM.modal({
            title: 'Tạo thông báo mới', size: 'md', confirmText: 'Gửi thông báo', content: `<form id="notifForm">
            <div class="modal-form-group"><label class="modal-form-label">Tiêu đề *</label><input class="modal-form-input" name="title" placeholder="Nhập tiêu đề thông báo"></div>
            <div class="modal-form-group"><label class="modal-form-label">Nội dung *</label><textarea class="modal-form-input" name="body" rows="4" style="height:auto;padding:12px" placeholder="Nhập nội dung thông báo..."></textarea></div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Loại</label><select class="modal-form-select" name="type"><option>Hệ thống</option><option>Nhân sự</option><option>Chính sách</option></select></div>
                <div class="modal-form-group"><label class="modal-form-label">Đối tượng</label><select class="modal-form-select" name="target"><option value="all">Tất cả</option>${MOCK_DATA.departments.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}</select></div>
            </div>
        </form>`,
            onConfirm() {
                const fd = new FormData(document.getElementById('notifForm'));
                if (!fd.get('title') || !fd.get('body')) { showToast('Vui lòng nhập tiêu đề và nội dung', 'error'); return; }
                const icons = { 'Hệ thống': { icon: 'info', bg: '#e4e8fc', color: '#4a5ac4' }, 'Nhân sự': { icon: 'person', bg: '#e6f4ea', color: '#2d7a3a' }, 'Chính sách': { icon: 'gavel', bg: '#fff3e0', color: '#e65100' } };
                const ic = icons[fd.get('type')] || icons['Hệ thống'];
                notifications.unshift({ id: HRM.generateId('NOTIF'), title: fd.get('title'), body: fd.get('body'), type: fd.get('type'), icon: ic.icon, iconBg: ic.bg, iconColor: ic.color, target: fd.get('target'), createdAt: new Date().toISOString(), isRead: false });
                render(); HRM.closeModal(); showToast('Đã gửi thông báo', 'success');
            }
        });
    });

    render();
});
