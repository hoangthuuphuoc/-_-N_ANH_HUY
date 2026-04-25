/* ============================================
   HRM Portal — Login/Register/Forgot Password
   Auth page form handlers
   ============================================ */

// ========================================
// TOAST NOTIFICATION (GLOBAL — auth pages)
// ========================================
if (typeof window.showToast !== 'function') {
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
    if (!document.getElementById('toastStyles')) {
        const style = document.createElement('style');
        style.id = 'toastStyles';
        style.textContent = `
            .toast-notification {
                position: fixed; top: 20px; right: 20px;
                display: flex; align-items: center; gap: 10px;
                padding: 14px 20px; border-radius: 12px;
                font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500;
                color: #fff; z-index: 10000;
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
    }
}

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {

        // ========================================
        // Toggle Password Visibility
        // ========================================
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.closest('.input-wrapper').querySelector('input');
                const icon = btn.querySelector('span');
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.textContent = 'visibility_off';
                } else {
                    input.type = 'password';
                    icon.textContent = 'visibility';
                }
            });
        });

        // ========================================
        // Form: Đăng nhập
        // ========================================
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            if (typeof Auth !== 'undefined' && Auth.redirectIfLoggedIn()) return;

            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                const btn = loginForm.querySelector('button[type="submit"]');

                if (!email || !password) {
                    showToast('Vui lòng nhập đầy đủ thông tin', 'warning');
                    return;
                }

                if (btn) { btn.classList.add('btn--loading'); btn.disabled = true; }

                if (typeof Auth !== 'undefined') {
                    const session = Auth.login(email, password);
                    if (session) {
                        showToast(`Xin chào, ${session.fullname}!`, 'success');
                        setTimeout(() => {
                            window.location.href = 'dashboard.html';
                        }, 800);
                    } else {
                        showToast('Email hoặc mật khẩu không đúng', 'error');
                        if (btn) { btn.classList.remove('btn--loading'); btn.disabled = false; }
                    }
                }
            });

            const btnGoogle = document.getElementById('btnGoogle');
            if (btnGoogle) {
                btnGoogle.addEventListener('click', () => {
                    showToast('Chức năng đăng nhập Google sẽ ra mắt sớm!', 'info');
                });
            }
        }

        // ========================================
        // Form: Đăng ký
        // ========================================
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const fullname = document.getElementById('fullname').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                const password = document.getElementById('password').value;
                const confirmPassword = document.getElementById('confirmPassword').value;
                const btn = registerForm.querySelector('button[type="submit"]');

                if (!fullname || !email || !phone || !password || !confirmPassword) {
                    showToast('Vui lòng nhập đầy đủ thông tin', 'warning');
                    return;
                }
                if (password !== confirmPassword) {
                    showToast('Mật khẩu xác nhận không khớp', 'error');
                    return;
                }

                if (btn) { btn.classList.add('btn--loading'); btn.disabled = true; }
                showToast('Đăng ký thành công! Đang chuyển hướng...', 'success');
                setTimeout(() => {
                    window.location.href = 'dangnhap.html';
                }, 1500);
            });

            document.querySelectorAll('.social-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const label = btn.getAttribute('aria-label') || 'Social';
                    showToast(`Đăng nhập bằng ${label} sẽ ra mắt sớm!`, 'info');
                });
            });
        }

        // ========================================
        // Form: Quên mật khẩu
        // ========================================
        const forgotForm = document.getElementById('forgotForm');
        if (forgotForm) {
            forgotForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('email').value;
                if (!email) {
                    showToast('Vui lòng nhập email công ty', 'warning');
                    return;
                }
                const btn = document.getElementById('btnSubmit');
                btn.textContent = '✓ Đã gửi yêu cầu!';
                btn.style.background = '#4a8c5c';
                btn.disabled = true;
                showToast('Đã gửi email khôi phục mật khẩu', 'success');
                setTimeout(() => {
                    btn.innerHTML = 'Gửi yêu cầu khôi phục <span class="material-icons-outlined btn-arrow">send</span>';
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            });
        }

        // ========================================
        // Dynamic copyright year (auth pages)
        // ========================================
        document.querySelectorAll('.footer-right').forEach(el => {
            el.textContent = el.textContent.replace(/© \d{4}/, `© ${new Date().getFullYear()}`);
        });

    });
})();
