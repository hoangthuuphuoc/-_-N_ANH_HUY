/* ============================================
   HRM Portal — Departments Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    let departments = [...MOCK_DATA.departments];
    const colors = ['#6C3CE0', '#0ECDB9', '#FF6B6B', '#FFB830', '#A855F7', '#3B82F6', '#EC4899', '#14B8A6'];

    function renderStats() {
        const statsEl = document.getElementById('deptStats');
        if (!statsEl) return;
        const totalEmps = departments.reduce((s, d) => s + d.employeeCount, 0);
        statsEl.innerHTML = `
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">apartment</span></div></div><span class="stat-card-label">Tổng phòng ban</span><span class="stat-card-value">${departments.length}</span></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">groups</span></div></div><span class="stat-card-label">Tổng nhân viên</span><span class="stat-card-value">${totalEmps}</span></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">leaderboard</span></div></div><span class="stat-card-label">TB nhân viên/phòng</span><span class="stat-card-value">${Math.round(totalEmps / (departments.length || 1))}</span></div>
            <div class="stat-card stat-card--highlight"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">trending_up</span></div></div><span class="stat-card-label">Phòng lớn nhất</span><span class="stat-card-value">${departments.length ? departments.reduce((a, b) => a.employeeCount > b.employeeCount ? a : b).name : '--'}</span></div>`;
    }

    function render() {
        const grid = document.getElementById('deptGrid');
        if (!grid) return;
        grid.innerHTML = departments.map(d => `
            <div class="dept-card">
                <div class="dept-card-accent" style="background:${d.color}"></div>
                <div class="dept-card-header">
                    <div class="dept-card-icon" style="background:${d.color}15;color:${d.color}"><span class="material-icons-outlined">apartment</span></div>
                    <div class="dept-card-actions">
                        <button class="table-action-btn" onclick="window.viewDeptEmps('${d.id}')" title="Xem nhân viên" aria-label="Xem nhân viên"><span class="material-icons-outlined">groups</span></button>
                        <button class="table-action-btn" onclick="window.editDept('${d.id}')" title="Sửa" aria-label="Sửa"><span class="material-icons-outlined">edit</span></button>
                        <button class="table-action-btn" onclick="window.deleteDept('${d.id}')" title="Xóa" aria-label="Xóa"><span class="material-icons-outlined">delete</span></button>
                    </div>
                </div>
                <div class="dept-card-name">${d.name}</div>
                <div class="dept-card-desc">${d.description}</div>
                <div class="dept-card-meta">
                    <div class="dept-card-meta-item"><span class="dept-card-meta-label">Quản lý</span><span class="dept-card-meta-value">${d.manager}</span></div>
                    <div class="dept-card-meta-item"><span class="dept-card-meta-label">Nhân viên</span><span class="dept-card-meta-value">${d.employeeCount} người</span></div>
                </div>
            </div>`).join('');
    }

    function deptFormHTML(dept = {}) {
        const managerOpts = MOCK_DATA.employees.filter(e => e.status === 'Đang làm').map(e => `<option value="${e.name}" ${dept.manager === e.name ? 'selected' : ''}>${e.name} (${e.position})</option>`).join('');
        return `<form id="deptForm">
            <div class="modal-form-group"><label class="modal-form-label">Tên phòng ban *</label><input class="modal-form-input" name="name" value="${dept.name || ''}" placeholder="VD: Phòng Kỹ thuật"></div>
            <div class="modal-form-group"><label class="modal-form-label">Mô tả</label><textarea class="modal-form-input" name="description" rows="3" style="height:auto;padding:12px" placeholder="Mô tả phòng ban...">${dept.description || ''}</textarea></div>
            <div class="modal-form-group"><label class="modal-form-label">Trưởng phòng *</label><select class="modal-form-select" name="manager"><option value="">Chọn quản lý</option>${managerOpts}</select></div>
        </form>`;
    }

    // Add department
    document.getElementById('btnAddDept')?.addEventListener('click', () => {
        HRM.modal({
            title: 'Thêm phòng ban', size: 'md', confirmText: 'Tạo phòng ban', content: deptFormHTML(),
            onConfirm() {
                const fd = new FormData(document.getElementById('deptForm'));
                if (!fd.get('name')) { showToast('Vui lòng nhập tên phòng ban', 'error'); return; }
                if (!fd.get('manager')) { showToast('Vui lòng chọn trưởng phòng', 'error'); return; }
                if (departments.some(d => d.name.toLowerCase() === fd.get('name').toLowerCase())) { showToast('Phòng ban đã tồn tại', 'error'); return; }
                departments.push({ id: HRM.generateId('DEPT'), name: fd.get('name'), description: fd.get('description'), manager: fd.get('manager'), managerEmpId: '', employeeCount: 0, color: colors[departments.length % colors.length] });
                renderStats(); render(); HRM.closeModal(); showToast(`Đã tạo phòng ban ${fd.get('name')}`, 'success');
            }
        });
    });

    // Edit
    window.editDept = function (id) {
        const dept = departments.find(d => d.id === id);
        if (!dept) return;
        HRM.modal({
            title: 'Sửa phòng ban', size: 'md', confirmText: 'Cập nhật', content: deptFormHTML(dept),
            onConfirm() {
                const fd = new FormData(document.getElementById('deptForm'));
                if (!fd.get('name')) { showToast('Vui lòng nhập tên phòng ban', 'error'); return; }
                dept.name = fd.get('name'); dept.description = fd.get('description'); dept.manager = fd.get('manager');
                renderStats(); render(); HRM.closeModal(); showToast(`Đã cập nhật ${dept.name}`, 'success');
            }
        });
    };

    // Delete
    window.deleteDept = function (id) {
        const dept = departments.find(d => d.id === id);
        if (!dept) return;
        HRM.confirm('Xóa phòng ban', `Xóa phòng ban <strong>${dept.name}</strong>? Tất cả nhân viên trong phòng ban sẽ cần được phân bổ lại.`, () => {
            departments = departments.filter(d => d.id !== id); renderStats(); render(); showToast(`Đã xóa ${dept.name}`, 'success');
        });
    };

    // View employees in department
    window.viewDeptEmps = function (id) {
        const dept = departments.find(d => d.id === id);
        if (!dept) return;
        const emps = MOCK_DATA.employees.filter(e => e.departmentId === id);
        const sc = { 'Đang làm': '#10B981', 'Thử việc': '#F59E0B', 'Nghỉ phép': '#8B5CF6', 'Nghỉ việc': '#EF4444' };

        const title = document.getElementById('deptEmpTitle');
        const section = document.getElementById('deptEmpSection');
        const tbody = document.getElementById('deptEmpTable');

        if (title) title.textContent = `Nhân viên phòng ${dept.name} (${emps.length} người)`;
        if (tbody) {
            if (emps.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><span class="empty-state-icon material-icons-outlined">groups</span><h3>Chưa có nhân viên</h3></div></td></tr>`;
            } else {
                tbody.innerHTML = emps.map(e => `<tr>
                    <td><div class="table-user"><div class="table-avatar" style="background:${e.avatarColor}">${e.avatar}</div><div><div class="table-user-name">${e.name}</div><div class="table-user-sub">${e.id}</div></div></div></td>
                    <td>${e.position}</td>
                    <td><span class="status-badge" style="background:${sc[e.status]}20;color:${sc[e.status]}">${e.status}</span></td>
                    <td>${e.email}</td>
                </tr>`).join('');
            }
        }
        if (section) {
            section.style.display = 'block';
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    renderStats();
    render();
});
