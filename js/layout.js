/* ============================================
   HRM Portal — Layout Logic
   Shared layout for all dashboard pages
   ============================================ */

(function () {
    'use strict';

    // ========================================
    // SIDEBAR TOGGLE (desktop collapse + mobile)
    // ========================================
    HRM.initSidebar = function () {
        const sidebar = document.querySelector('.sidebar');
        const main = document.querySelector('.main-content');
        if (!sidebar) return;

        const toggle = document.createElement('button');
        toggle.className = 'sidebar-toggle';
        toggle.setAttribute('aria-label', 'Mở/đóng menu');
        toggle.innerHTML = '<span class="material-icons-outlined">menu</span>';
        const header = document.querySelector('.header');
        if (header) header.prepend(toggle);

        const collapsed = localStorage.getItem('hrm_sidebar_collapsed') === 'true';
        if (collapsed) { sidebar.classList.add('sidebar--collapsed'); if (main) main.classList.add('main-content--expanded'); }

        const backdrop = document.createElement('div');
        backdrop.className = 'sidebar-backdrop';
        document.body.appendChild(backdrop);

        const isMobile = () => window.innerWidth <= 768;

        toggle.addEventListener('click', () => {
            if (isMobile()) {
                sidebar.classList.toggle('sidebar--mobile-open');
                backdrop.classList.toggle('sidebar-backdrop--active');
            } else {
                sidebar.classList.toggle('sidebar--collapsed');
                if (main) main.classList.toggle('main-content--expanded');
                localStorage.setItem('hrm_sidebar_collapsed', sidebar.classList.contains('sidebar--collapsed'));
            }
        });

        backdrop.addEventListener('click', () => {
            sidebar.classList.remove('sidebar--mobile-open');
            backdrop.classList.remove('sidebar-backdrop--active');
        });

        sidebar.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                if (isMobile()) {
                    sidebar.classList.remove('sidebar--mobile-open');
                    backdrop.classList.remove('sidebar-backdrop--active');
                }
            });
        });
    };

    // ========================================
    // NOTIFICATION DROPDOWN
    // ========================================
    HRM.initNotifications = function () {
        const btn = [...document.querySelectorAll('.header-icon-btn')].find(b =>
            b.querySelector('.material-icons-outlined')?.textContent.trim() === 'notifications'
        );
        if (!btn) return;

        const unread = MOCK_DATA.notifications.filter(n => !n.isRead);
        const badge = btn.querySelector('.badge');
        if (badge) { badge.style.display = unread.length > 0 ? 'block' : 'none'; }

        btn.style.position = 'relative';
        const dropdown = document.createElement('div');
        dropdown.className = 'notif-dropdown';
        dropdown.innerHTML = `
            <div class="notif-dropdown-header">
                <span class="notif-dropdown-title">Thông báo</span>
                <span class="notif-dropdown-count">${unread.length} chưa đọc</span>
            </div>
            <div class="notif-dropdown-list">
                ${MOCK_DATA.notifications.slice(0, 5).map(n => `
                    <a href="thongbao.html" class="notif-dropdown-item ${!n.isRead ? 'notif-dropdown-item--unread' : ''}">
                        <span class="material-icons-outlined" style="color:${n.iconColor};font-size:18px">${n.icon}</span>
                        <div class="notif-dropdown-item-content">
                            <span class="notif-dropdown-item-title">${n.title}</span>
                            <span class="notif-dropdown-item-time">${HRM.timeAgo(n.createdAt)}</span>
                        </div>
                    </a>
                `).join('')}
            </div>
            <a href="thongbao.html" class="notif-dropdown-footer">Xem tất cả thông báo</a>
        `;
        btn.appendChild(dropdown);

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('notif-dropdown--active');
            document.querySelectorAll('.user-dropdown--active').forEach(d => d.classList.remove('user-dropdown--active'));
        });
        document.addEventListener('click', () => dropdown.classList.remove('notif-dropdown--active'));
    };

    // ========================================
    // USER MENU DROPDOWN
    // ========================================
    HRM.initUserMenu = function () {
        const userEl = document.querySelector('.header-user');
        if (!userEl) return;
        userEl.style.position = 'relative';
        const dropdown = document.createElement('div');
        dropdown.className = 'user-dropdown';
        dropdown.innerHTML = `
            <a href="hoso.html" class="user-dropdown-item" id="userProfileBtn"><span class="material-icons-outlined">person</span> Hồ sơ cá nhân</a>
            <a href="caidat.html" class="user-dropdown-item"><span class="material-icons-outlined">settings</span> Cài đặt</a>
            <div class="user-dropdown-divider"></div>
            <a href="#" class="user-dropdown-item user-dropdown-item--danger" id="userLogoutBtn"><span class="material-icons-outlined">logout</span> Đăng xuất</a>
        `;
        userEl.appendChild(dropdown);

        userEl.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('user-dropdown--active');
            document.querySelectorAll('.notif-dropdown--active').forEach(d => d.classList.remove('notif-dropdown--active'));
        });
        document.addEventListener('click', () => dropdown.classList.remove('user-dropdown--active'));

        dropdown.querySelector('#userProfileBtn').addEventListener('click', (e) => {
            // Updated to navigate to hoso.html instead of opening modal
            window.location.href = 'hoso.html';
        });

        dropdown.querySelector('#userLogoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            HRM.confirm('Đăng xuất', 'Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?', () => Auth.logout());
        });
    };

    // ========================================
    // HELP BUTTON (dynamic version)
    // ========================================
    HRM.initHelpButton = function () {
        const helpBtn = [...document.querySelectorAll('.header-icon-btn')].find(b =>
            b.querySelector('.material-icons-outlined')?.textContent.trim() === 'help_outline'
        );
        if (helpBtn) {
            helpBtn.addEventListener('click', () => {
                const year = new Date().getFullYear();
                HRM.modal({
                    title: 'Trợ giúp', type: 'detail', size: 'md',
                    content: `<div style="padding:8px 0">
                        <p style="color:var(--n-600);line-height:1.8;margin-bottom:16px">Chào mừng bạn đến với <strong>HRM Portal</strong> — hệ thống quản lý nhân sự toàn diện.</p>
                        <div style="display:flex;flex-direction:column;gap:12px">
                            <div style="display:flex;gap:12px;align-items:start"><span class="material-icons-outlined" style="color:var(--accent);font-size:20px">groups</span><div><strong>Nhân viên:</strong> Quản lý thông tin nhân sự, tìm kiếm và lọc</div></div>
                            <div style="display:flex;gap:12px;align-items:start"><span class="material-icons-outlined" style="color:var(--accent);font-size:20px">apartment</span><div><strong>Phòng ban:</strong> Tổ chức cơ cấu bộ máy</div></div>
                            <div style="display:flex;gap:12px;align-items:start"><span class="material-icons-outlined" style="color:var(--accent);font-size:20px">account_balance_wallet</span><div><strong>Lương bổng:</strong> Tạo bảng lương, duyệt và thanh toán</div></div>
                            <div style="display:flex;gap:12px;align-items:start"><span class="material-icons-outlined" style="color:var(--accent);font-size:20px">fingerprint</span><div><strong>Chấm công:</strong> Theo dõi giờ giấc và chuyên cần</div></div>
                            <div style="display:flex;gap:12px;align-items:start"><span class="material-icons-outlined" style="color:var(--accent);font-size:20px">assessment</span><div><strong>Báo cáo:</strong> Phân tích và thống kê dữ liệu</div></div>
                        </div>
                        <p style="color:var(--n-400);font-size:12px;margin-top:16px">Phiên bản HRM Portal v2.5 · © ${year}</p>
                    </div>`
                });
            });
        }
    };

    // ========================================
    // PAGE INIT (call on every dashboard page)
    // ========================================
    HRM.init = function () {
        if (typeof Auth !== 'undefined') {
            if (!Auth.requireAuth()) throw new Error('redirect');
            Auth.renderUserInfo();
        }
        this.initSidebar();
        this.initNotifications();
        this.initUserMenu();
        this.initHelpButton();
        this.applyRoleUI();

        const logoutBtn = document.getElementById('btnLogout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.confirm('Đăng xuất', 'Bạn có chắc chắn muốn đăng xuất khỏi hệ thống?', () => Auth.logout());
            });
        }
    };

})();
