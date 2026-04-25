/* ============================================
   HRM Portal - Auth Logic
   Xử lý đăng nhập / đăng xuất / bảo vệ trang
   ============================================ */

const Auth = {

    // Key lưu session trong localStorage
    SESSION_KEY: 'hrm_session',

    /**
     * Đăng nhập: kiểm tra email + password với mock data
     * @returns {object|null} user nếu thành công, null nếu sai
     */
    login(email, password) {
        const user = MOCK_DATA.users.find(
            u => u.email === email && u.password === password
        );
        if (user) {
            const session = {
                id: user.id,
                email: user.email,
                fullname: user.fullname,
                role: user.role,
                avatar: user.avatar,
                loggedInAt: new Date().toISOString()
            };
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
            return session;
        }
        return null;
    },

    /**
     * Đăng xuất: xóa session → quay về trang đăng nhập
     */
    logout() {
        localStorage.removeItem(this.SESSION_KEY);
        window.location.href = 'dangnhap.html';
    },

    /**
     * Lấy session hiện tại
     * @returns {object|null}
     */
    getSession() {
        const raw = localStorage.getItem(this.SESSION_KEY);
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch {
            return null;
        }
    },

    /**
     * Kiểm tra đã đăng nhập chưa
     */
    isLoggedIn() {
        return this.getSession() !== null;
    },

    /**
     * Bảo vệ trang dashboard — redirect nếu chưa đăng nhập
     */
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'dangnhap.html';
            return false;
        }
        return true;
    },

    /**
     * Nếu đã đăng nhập mà vào trang login → redirect sang dashboard
     */
    redirectIfLoggedIn() {
        if (this.isLoggedIn()) {
            window.location.href = 'dashboard.html';
            return true;
        }
        return false;
    },

    /**
     * Render thông tin user lên header (avatar + tên)
     */
    renderUserInfo() {
        const session = this.getSession();
        if (!session) return;

        const nameEl = document.getElementById('userName');
        const roleEl = document.getElementById('userRole');
        const avatarEl = document.getElementById('userAvatar');

        if (nameEl) nameEl.textContent = session.fullname;
        if (roleEl) roleEl.textContent = session.role;
        if (avatarEl) avatarEl.textContent = session.avatar;
    }
};
