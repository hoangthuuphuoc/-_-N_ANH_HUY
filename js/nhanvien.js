/* ============================================
   HRM Portal — Employees Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    // State
    let employees = [...MOCK_DATA.employees];
    let currentPage = 1;
    let searchTerm = '';
    let filters = {};
    let sortField = '';
    let sortDir = 'asc';
    const perPage = 8;

    // Populate department filter
    const filterDept = document.getElementById('filterDept');
    if (filterDept) {
        MOCK_DATA.departments.forEach(d => {
            filterDept.innerHTML += `<option value="${d.name}">${d.name}</option>`;
        });
        filterDept.addEventListener('change', (e) => { filters.department = e.target.value; currentPage = 1; renderTable(); });
    }

    document.getElementById('searchInput')?.addEventListener('input', (e) => { searchTerm = e.target.value; currentPage = 1; renderTable(); });
    document.getElementById('filterStatus')?.addEventListener('change', (e) => { filters.status = e.target.value; currentPage = 1; renderTable(); });

    // Render stats
    function renderStats() {
        const empStats = document.getElementById('empStats');
        if (!empStats) return;
        const s = { total: employees.length, active: employees.filter(e => e.status === 'Đang làm').length, trial: employees.filter(e => e.status === 'Thử việc').length, depts: MOCK_DATA.departments.length };
        empStats.innerHTML = `
            <div class="stat-card" style="--i:0"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">groups</span></div></div><span class="stat-card-label">Tổng nhân viên</span><span class="stat-card-value">${s.total}</span></div>
            <div class="stat-card" style="--i:1"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">person_add</span></div><span class="stat-badge stat-badge--up">Mới</span></div><span class="stat-card-label">Đang hoạt động</span><span class="stat-card-value">${s.active}</span></div>
            <div class="stat-card" style="--i:2"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">pending</span></div></div><span class="stat-card-label">Đang thử việc</span><span class="stat-card-value">${s.trial}</span></div>
            <div class="stat-card stat-card--highlight" style="--i:3"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">apartment</span></div></div><span class="stat-card-label">Số phòng ban</span><span class="stat-card-value">${s.depts}</span></div>`;
    }

    // Render table
    function renderTable() {
        const tbody = document.getElementById('employeeTable');
        const paginationEl = document.getElementById('pagination');
        if (!tbody) return;

        let data = HRM.filterData(employees, searchTerm, filters, ['name', 'email', 'id', 'phone', 'department']);
        if (sortField) data = HRM.sortData(data, sortField, sortDir);
        const pag = HRM.paginate(data, currentPage, perPage);

        if (pag.items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><span class="empty-state-icon material-icons-outlined">search_off</span><h3>Không tìm thấy nhân viên</h3><p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.</p></div></td></tr>`;
        } else {
            const statusColors = { 'Đang làm': '#10B981', 'Thử việc': '#F59E0B', 'Nghỉ phép': '#8B5CF6', 'Nghỉ việc': '#EF4444' };
            tbody.innerHTML = pag.items.map(emp => `
                <tr>
                    <td><div class="table-user"><div class="table-avatar" style="background:${emp.avatarColor}">${emp.avatar}</div><div><div class="table-user-name">${emp.name}</div><div class="table-user-sub">ID: ${emp.id}</div></div></div></td>
                    <td>${emp.department}</td>
                    <td>${emp.position}</td>
                    <td><span class="status-badge" style="background:${statusColors[emp.status] || '#888'}20;color:${statusColors[emp.status] || '#888'}">${emp.status}</span></td>
                    <td><div><div style="font-size:var(--text-sm)">${emp.email}</div><div style="font-size:var(--text-xs);color:var(--n-400)">${emp.phone}</div></div></td>
                    <td><div class="table-actions">
                        <button class="table-action-btn" onclick="window.viewEmployee('${emp.id}')" title="Xem" aria-label="Xem"><span class="material-icons-outlined">visibility</span></button>
                        <button class="table-action-btn" onclick="window.editEmployee('${emp.id}')" title="Sửa" aria-label="Sửa"><span class="material-icons-outlined">edit</span></button>
                        <button class="table-action-btn" onclick="window.deleteEmployee('${emp.id}')" title="Xóa" aria-label="Xóa"><span class="material-icons-outlined">delete</span></button>
                    </div></td>
                </tr>`).join('');
        }
        if (paginationEl) HRM.renderPagination(paginationEl, pag, (p) => { currentPage = p; renderTable(); });
    }

    // Sort
    document.querySelectorAll('[data-sort]').forEach(th => {
        th.addEventListener('click', () => {
            const f = th.dataset.sort;
            if (sortField === f) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
            else { sortField = f; sortDir = 'asc'; }
            renderTable();
        });
    });

    // Employee form HTML
    function empFormHTML(emp = {}) {
        const deptOptions = MOCK_DATA.departments.map(d => `<option value="${d.name}" ${emp.department === d.name ? 'selected' : ''}>${d.name}</option>`).join('');
        return `<form id="empForm">
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Họ tên *</label><input class="modal-form-input" name="name" value="${emp.name || ''}" placeholder="Nhập họ tên"></div>
                <div class="modal-form-group"><label class="modal-form-label">Email *</label><input class="modal-form-input" name="email" value="${emp.email || ''}" placeholder="email@company.com"></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Số điện thoại *</label><input class="modal-form-input" name="phone" value="${emp.phone || ''}" placeholder="0901 234 567"></div>
                <div class="modal-form-group"><label class="modal-form-label">Chức vụ *</label><input class="modal-form-input" name="position" value="${emp.position || ''}" placeholder="Nhập chức vụ"></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Phòng ban *</label><select class="modal-form-select" name="department"><option value="">Chọn phòng ban</option>${deptOptions}</select></div>
                <div class="modal-form-group"><label class="modal-form-label">Trạng thái</label><select class="modal-form-select" name="status">
                    <option value="Đang làm" ${emp.status === 'Đang làm' ? 'selected' : ''}>Đang làm</option>
                    <option value="Thử việc" ${emp.status === 'Thử việc' ? 'selected' : ''}>Thử việc</option>
                    <option value="Nghỉ phép" ${emp.status === 'Nghỉ phép' ? 'selected' : ''}>Nghỉ phép</option>
                    <option value="Nghỉ việc" ${emp.status === 'Nghỉ việc' ? 'selected' : ''}>Nghỉ việc</option>
                </select></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Ngày vào làm</label><input class="modal-form-input" name="joinDate" type="date" value="${emp.joinDate || ''}"></div>
                <div class="modal-form-group"><label class="modal-form-label">Lương cơ bản</label><input class="modal-form-input" name="salary" type="number" value="${emp.salary || ''}" placeholder="VND"></div>
            </div>
        </form>`;
    }

    const formRules = {
        name: { required: true, minLength: 2, requiredMsg: 'Vui lòng nhập họ tên' },
        email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Email không hợp lệ' },
        phone: { required: true, requiredMsg: 'Vui lòng nhập số điện thoại' },
        position: { required: true, requiredMsg: 'Vui lòng nhập chức vụ' },
        department: { required: true, requiredMsg: 'Vui lòng chọn phòng ban' }
    };

    // Add employee
    document.getElementById('btnAddEmp')?.addEventListener('click', () => {
        HRM.modal({
            title: 'Thêm nhân viên mới',
            content: empFormHTML(),
            size: 'lg',
            confirmText: 'Thêm nhân viên',
            onConfirm() {
                const form = document.getElementById('empForm');
                if (!HRM.validateForm(form, formRules)) return;
                const fd = new FormData(form);
                const newEmp = {
                    id: HRM.generateId('EMP'),
                    name: fd.get('name'),
                    email: fd.get('email'),
                    phone: fd.get('phone'),
                    position: fd.get('position'),
                    department: fd.get('department'),
                    departmentId: MOCK_DATA.departments.find(d => d.name === fd.get('department'))?.id || '',
                    status: fd.get('status') || 'Đang làm',
                    joinDate: fd.get('joinDate') || new Date().toISOString().split('T')[0],
                    salary: parseInt(fd.get('salary')) || 0,
                    avatar: fd.get('name').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
                    avatarColor: ['#818CF8', '#38BDF8', '#34D399', '#FB923C', '#F472B6', '#A78BFA'][Math.floor(Math.random() * 6)]
                };
                employees.push(newEmp);
                MOCK_DATA.employees.push(newEmp);
                renderStats(); renderTable();
                HRM.closeModal();
                showToast(`Đã thêm nhân viên ${newEmp.name}`, 'success');
            }
        });
    });

    // View employee
    window.viewEmployee = function (id) {
        const emp = employees.find(e => e.id === id);
        if (!emp) return;
        const statusColors = { 'Đang làm': '#10B981', 'Thử việc': '#F59E0B', 'Nghỉ phép': '#8B5CF6', 'Nghỉ việc': '#EF4444' };
        HRM.modal({
            title: 'Chi tiết nhân viên',
            type: 'detail',
            size: 'md',
            content: `
                <div style="text-align:center;margin-bottom:24px">
                    <div style="width:64px;height:64px;border-radius:16px;background:${emp.avatarColor};display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:#fff;margin-bottom:12px">${emp.avatar}</div>
                    <h3 style="font-size:18px;font-weight:700;color:var(--n-900)">${emp.name}</h3>
                    <p style="font-size:13px;color:var(--n-400)">${emp.id} · ${emp.position}</p>
                    <span class="status-badge" style="background:${statusColors[emp.status]}20;color:${statusColors[emp.status]};margin-top:8px;display:inline-flex">${emp.status}</span>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
                    <div><span style="font-size:11px;color:var(--n-400);text-transform:uppercase;font-weight:600;letter-spacing:0.06em">Phòng ban</span><p style="font-weight:600;color:var(--n-800);margin-top:2px">${emp.department}</p></div>
                    <div><span style="font-size:11px;color:var(--n-400);text-transform:uppercase;font-weight:600;letter-spacing:0.06em">Email</span><p style="font-weight:600;color:var(--n-800);margin-top:2px">${emp.email}</p></div>
                    <div><span style="font-size:11px;color:var(--n-400);text-transform:uppercase;font-weight:600;letter-spacing:0.06em">Điện thoại</span><p style="font-weight:600;color:var(--n-800);margin-top:2px">${emp.phone}</p></div>
                    <div><span style="font-size:11px;color:var(--n-400);text-transform:uppercase;font-weight:600;letter-spacing:0.06em">Ngày vào làm</span><p style="font-weight:600;color:var(--n-800);margin-top:2px">${HRM.formatDate(emp.joinDate)}</p></div>
                    <div><span style="font-size:11px;color:var(--n-400);text-transform:uppercase;font-weight:600;letter-spacing:0.06em">Lương cơ bản</span><p style="font-weight:600;color:var(--n-800);margin-top:2px">${HRM.formatCurrency(emp.salary)} VNĐ</p></div>
                </div>`
        });
    };

    // Edit employee
    window.editEmployee = function (id) {
        const emp = employees.find(e => e.id === id);
        if (!emp) return;
        HRM.modal({
            title: 'Sửa thông tin nhân viên',
            content: empFormHTML(emp),
            size: 'lg',
            confirmText: 'Cập nhật',
            onConfirm() {
                const form = document.getElementById('empForm');
                if (!HRM.validateForm(form, formRules)) return;
                const fd = new FormData(form);
                Object.assign(emp, { name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), position: fd.get('position'), department: fd.get('department'), status: fd.get('status'), joinDate: fd.get('joinDate'), salary: parseInt(fd.get('salary')) || emp.salary });
                emp.avatar = emp.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
                renderStats(); renderTable();
                HRM.closeModal();
                showToast(`Đã cập nhật ${emp.name}`, 'success');
            }
        });
    };

    // Delete employee
    window.deleteEmployee = function (id) {
        const emp = employees.find(e => e.id === id);
        if (!emp) return;
        HRM.confirm('Xóa nhân viên', `Bạn có chắc muốn xóa nhân viên <strong>${emp.name}</strong> (${emp.id})?<br>Hành động này không thể hoàn tác.`, () => {
            employees = employees.filter(e => e.id !== id);
            const idx = MOCK_DATA.employees.findIndex(e => e.id === id);
            if (idx > -1) MOCK_DATA.employees.splice(idx, 1);
            renderStats(); renderTable();
            showToast(`Đã xóa nhân viên ${emp.name}`, 'success');
        });
    };

    // Export CSV
    document.getElementById('btnExport')?.addEventListener('click', () => {
        const data = HRM.filterData(employees, searchTerm, filters, ['name', 'email', 'id', 'phone']);
        HRM.exportCSV(data, 'nhanvien.csv', [
            { key: 'id', label: 'Mã NV' }, { key: 'name', label: 'Họ tên' }, { key: 'department', label: 'Phòng ban' },
            { key: 'position', label: 'Chức vụ' }, { key: 'status', label: 'Trạng thái' }, { key: 'email', label: 'Email' },
            { key: 'phone', label: 'SĐT' }, { key: 'joinDate', label: 'Ngày vào làm' }, { key: 'salary', label: 'Lương' }
        ]);
    });

    // Read URL search param (H5)
    const urlParams = new URLSearchParams(window.location.search);
    const urlSearch = urlParams.get('search');
    if (urlSearch) {
        searchTerm = urlSearch;
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = urlSearch;
    }

    renderStats();
    renderTable();
});
