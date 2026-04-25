/* ============================================
   HRM Portal — Hồ Sơ Cá Nhân Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    // Elements
    const dashboard = document.querySelector('.profile-dashboard');
    const btnEdit = document.getElementById('btnEditProfile');
    const btnCancel = document.getElementById('btnCancelEdit');
    const formPersonal = document.getElementById('formPersonal');

    // Auth Session Info
    const session = typeof Auth !== 'undefined' ? Auth.getSession() : null;
    if (!session) {
        window.location.href = 'dangnhap.html';
        return;
    }

    // Load initial data (mocking the session user data from MOCK_DATA mostly)
    // We try to find the employee in MOCK_DATA if they're an employee, otherwise fallback to session
    let currentUser = null;

    if (session.role === 'employee' || session.role === 'hr') {
        currentUser = MOCK_DATA.employees.find(e => e.email === session.email);
    }

    if (!currentUser) {
        currentUser = {
            id: 'US001',
            name: session.fullname || 'Admin User',
            email: session.email || 'admin@company.com',
            phone: '0987654321',
            department: 'Ban Giám Đốc',
            position: 'System Administrator',
            joinDate: '2023-01-01',
            status: 'Đang làm',
            avatar: session.avatar || 'AU',
            avatarColor: '#8B5CF6',
            salary: 50000000,
            gender: 'Nam',
            dob: '1990-05-15',
            cccd: '001090123456',
            address: 'Tòa nhà Landmark 81, Vinhomes Central Park, Bình Thạnh, TP.HCM',
            marriage: 'Độc thân',
            emergency: 'Nguyễn Văn A - 0912345678',
            contractType: 'Hợp đồng vô thời hạn',
            manager: 'Không có'
        };
    } else {
        // Add extra fields for profile that might not be in generic employee data
        currentUser = {
            ...currentUser,
            gender: currentUser.gender || 'Chưa cập nhật',
            dob: currentUser.dob || '',
            cccd: currentUser.cccd || '',
            address: currentUser.address || '',
            marriage: currentUser.marriage || 'Chưa cập nhật',
            emergency: currentUser.emergency || '',
            contractType: currentUser.contractType || 'Hợp đồng lao động 12 tháng',
            manager: currentUser.manager || 'Giám đốc'
        };
    }

    // Role-based UI updates inside Profile
    const roleColors = { 'admin': '#8B5CF6', 'hr': '#38BDF8', 'employee': '#10B981' };
    const statusColors = { 'Đang làm': '#10B981', 'Thử việc': '#38BDF8', 'Nghỉ phép': '#FB923C', 'Nghỉ việc': '#EF4444' };

    function renderView() {
        // Header
        document.getElementById('viewAvatar').textContent = currentUser.avatar;
        document.getElementById('viewAvatar').style.backgroundColor = currentUser.avatarColor;
        document.getElementById('viewName').textContent = currentUser.name;
        document.getElementById('viewJob').textContent = `${currentUser.position} · ${currentUser.department}`;

        const badge = document.getElementById('viewStatus');
        badge.textContent = currentUser.status;
        badge.style.backgroundColor = (statusColors[currentUser.status] || '#888') + '20';
        badge.style.color = statusColors[currentUser.status] || '#888';

        document.getElementById('viewEmpId').textContent = currentUser.id;
        document.getElementById('viewEmailHeader').textContent = currentUser.email;

        // Personal
        document.getElementById('vName').textContent = currentUser.name;
        document.getElementById('vDob').textContent = currentUser.dob ? HRM.formatDate(currentUser.dob) : 'Chưa có';
        document.getElementById('vDob').className = currentUser.dob ? 'detail-value' : 'detail-value detail-value--empty';
        document.getElementById('vGender').textContent = currentUser.gender;
        document.getElementById('vCccd').textContent = currentUser.cccd || 'Chưa cập nhật';
        document.getElementById('vCccd').className = currentUser.cccd ? 'detail-value' : 'detail-value detail-value--empty';
        document.getElementById('vEmail').textContent = currentUser.email;
        document.getElementById('vPhone').textContent = currentUser.phone;
        document.getElementById('vAddress').textContent = currentUser.address || 'Chưa cập nhật';
        document.getElementById('vAddress').className = currentUser.address ? 'detail-value' : 'detail-value detail-value--empty';
        document.getElementById('vMarriage').textContent = currentUser.marriage;
        document.getElementById('vEmergency').textContent = currentUser.emergency || 'Chưa cập nhật';
        document.getElementById('vEmergency').className = currentUser.emergency ? 'detail-value' : 'detail-value detail-value--empty';

        // Work
        document.getElementById('wId').textContent = currentUser.id;
        document.getElementById('wDept').textContent = currentUser.department;
        document.getElementById('wPos').textContent = currentUser.position;
        document.getElementById('wJoin').textContent = HRM.formatDate(currentUser.joinDate);
        document.getElementById('wContract').textContent = currentUser.contractType;
        document.getElementById('wManager').textContent = currentUser.manager;
        const wSalary = document.getElementById('wSalary');
        if (wSalary) wSalary.textContent = HRM.formatCurrency(currentUser.salary || 0) + ' VNĐ';

        // Security
        document.getElementById('secEmail').textContent = currentUser.email;
        document.getElementById('secRole').textContent = (session.role || 'employee').toUpperCase();
    }

    function populateEditForm() {
        const f = formPersonal.elements;
        f.name.value = currentUser.name;
        f.dob.value = currentUser.dob;
        f.gender.value = currentUser.gender === 'Chưa cập nhật' ? 'Nam' : currentUser.gender;
        f.cccd.value = currentUser.cccd;
        f.email.value = currentUser.email;
        f.phone.value = currentUser.phone;
        f.address.value = currentUser.address;
        f.marriage.value = currentUser.marriage === 'Chưa cập nhật' ? 'Độc thân' : currentUser.marriage;
        f.emergency.value = currentUser.emergency;
    }

    // Toggle Edit Mode
    if (btnEdit) {
        btnEdit.addEventListener('click', () => {
            dashboard.classList.add('profile-dashboard--editing');
            populateEditForm();
        });
    }

    if (btnCancel) {
        btnCancel.addEventListener('click', () => {
            dashboard.classList.remove('profile-dashboard--editing');
        });
    }

    // Save Form
    const formRules = {
        name: { required: true, requiredMsg: 'Vui lòng nhập họ tên' },
        email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Email không hợp lệ' },
        phone: { required: true, requiredMsg: 'Vui lòng nhập số điện thoại' }
    };

    if (formPersonal) {
        formPersonal.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!HRM.validateForm(formPersonal, formRules)) return;

            const btn = document.getElementById('btnSaveProfile');
            const oText = btn.innerHTML;
            btn.innerHTML = '<span class="material-icons-outlined spinner">rotate_right</span> Đang lưu...';
            btn.disabled = true;

            setTimeout(() => {
                const fd = new FormData(formPersonal);
                currentUser.name = fd.get('name');
                currentUser.dob = fd.get('dob');
                currentUser.gender = fd.get('gender');
                currentUser.cccd = fd.get('cccd');
                currentUser.email = fd.get('email');
                currentUser.phone = fd.get('phone');
                currentUser.address = fd.get('address');
                currentUser.marriage = fd.get('marriage');
                currentUser.emergency = fd.get('emergency');

                // Update session if needed
                if (session.email === currentUser.email) {
                    session.fullname = currentUser.name;
                    Auth.setSession(session);
                    Auth.renderUserInfo();
                }

                renderView();
                dashboard.classList.remove('profile-dashboard--editing');
                btn.innerHTML = oText;
                btn.disabled = false;
                showToast('Cập nhật hồ sơ thành công!', 'success');
            }, 600);
        });
    }

    // Avatar upload
    const avatarUpload = document.getElementById('avatarUpload');
    const avatarInput = document.getElementById('avatarInput');
    const avatarPreview = document.getElementById('avatarPreview');
    const viewAvatar = document.getElementById('viewAvatar');

    if (avatarInput) {
        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    avatarPreview.src = e.target.result;
                    avatarPreview.style.display = 'block';
                    viewAvatar.style.display = 'none';
                    showToast('Đã cập nhật ảnh đại diện tạm thời', 'success');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Change Password Modal
    const btnChangePwd = document.getElementById('btnChangePwd');
    if (btnChangePwd) {
        btnChangePwd.addEventListener('click', () => {
            HRM.modal({
                title: 'Đổi mật khẩu',
                size: 'sm',
                confirmText: 'Cập nhật',
                content: `
                    <form id="pwdForm">
                        <div class="modal-form-group">
                            <label class="modal-form-label">Mật khẩu hiện tại *</label>
                            <div class="auth-input-group">
                                <span class="material-icons-outlined">lock</span>
                                <input type="password" name="oldPwd" class="modal-form-input" placeholder="Nhập mật khẩu hiện tại" style="padding-left:40px">
                                <span class="material-icons-outlined auth-toggle-pwd" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);cursor:pointer;color:var(--n-400)">visibility</span>
                            </div>
                        </div>
                        <div class="modal-form-group">
                            <label class="modal-form-label">Mật khẩu mới * (tối thiểu 8 ký tự)</label>
                            <div class="auth-input-group">
                                <span class="material-icons-outlined">key</span>
                                <input type="password" name="newPwd" class="modal-form-input" placeholder="Nhập mật khẩu mới" style="padding-left:40px">
                                <span class="material-icons-outlined auth-toggle-pwd" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);cursor:pointer;color:var(--n-400)">visibility</span>
                            </div>
                        </div>
                        <div class="modal-form-group">
                            <label class="modal-form-label">Xác nhận mật khẩu *</label>
                            <div class="auth-input-group">
                                <span class="material-icons-outlined">verified</span>
                                <input type="password" name="confPwd" class="modal-form-input" placeholder="Xác nhận mật khẩu mới" style="padding-left:40px">
                                <span class="material-icons-outlined auth-toggle-pwd" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);cursor:pointer;color:var(--n-400)">visibility</span>
                            </div>
                        </div>
                    </form>
                `,
                onConfirm() {
                    const form = document.getElementById('pwdForm');
                    const fd = new FormData(form);
                    if (!fd.get('oldPwd')) { showToast('Vui lòng nhập mật khẩu hiện tại', 'error'); return; }
                    if (!fd.get('newPwd') || fd.get('newPwd').length < 8) { showToast('Mật khẩu mới phải từ 8 ký tự', 'error'); return; }
                    if (fd.get('newPwd') !== fd.get('confPwd')) { showToast('Xác nhận mật khẩu không khớp', 'error'); return; }

                    HRM.closeModal();
                    showToast('Đã đổi mật khẩu thành công', 'success');
                }
            });

            // Delegate toggle password inside modal
            setTimeout(() => {
                document.querySelectorAll('#pwdForm .auth-toggle-pwd').forEach(toggle => {
                    toggle.addEventListener('click', function () {
                        const input = this.parentElement.querySelector('input');
                        if (input.type === 'password') {
                            input.type = 'text';
                            this.textContent = 'visibility_off';
                        } else {
                            input.type = 'password';
                            this.textContent = 'visibility';
                        }
                    });
                });
            }, 100);
        });
    }

    // 2FA toggle mock
    const toggle2fa = document.getElementById('toggle2FA');
    if (toggle2fa) {
        toggle2fa.addEventListener('change', (e) => {
            if (e.target.checked) {
                showToast('Đã bật bảo mật 2 lớp', 'success');
            } else {
                showToast('Đã tắt bảo mật 2 lớp', 'warning');
            }
        });
    }

    // Logout other devices
    const btnLogoutOther = document.getElementById('btnLogoutOther');
    if (btnLogoutOther) {
        btnLogoutOther.addEventListener('click', () => {
            HRM.confirm('Đăng xuất thiết bị khác', 'Bạn có chắc muốn đăng xuất khỏi tất cả các thiết bị khác?', () => {
                showToast('Đã đăng xuất khỏi các thiết bị khác', 'success');
            });
        });
    }

    // Init View
    renderView();
});
