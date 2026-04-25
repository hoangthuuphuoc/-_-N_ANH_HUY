/* ============================================
   HRM Portal — Attendance Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    let attendance = [...MOCK_DATA.attendance];
    let currentPage = 1, searchTerm = '', filters = {};

    const filterDept = document.getElementById('filterDept');
    if (filterDept) {
        MOCK_DATA.departments.forEach(d => { filterDept.innerHTML += `<option value="${d.name}">${d.name}</option>`; });
        filterDept.addEventListener('change', (e) => { filters.department = e.target.value; currentPage = 1; renderTable(); });
    }

    document.getElementById('searchInput')?.addEventListener('input', (e) => { searchTerm = e.target.value; currentPage = 1; renderTable(); });
    document.getElementById('filterStatus')?.addEventListener('change', (e) => { filters.status = e.target.value; currentPage = 1; renderTable(); });

    // Stats
    function renderStats() {
        const statsEl = document.getElementById('attStats');
        if (!statsEl) return;
        const onTime = attendance.filter(a => a.status === 'Đúng giờ').length;
        const late = attendance.filter(a => a.status === 'Đi muộn').length;
        const leave = attendance.filter(a => a.status === 'Nghỉ phép').length;
        const absent = attendance.filter(a => a.status === 'Vắng mặt').length;
        statsEl.innerHTML = `
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">check_circle</span></div><span class="stat-badge stat-badge--up">${Math.round(onTime / attendance.length * 100)}%</span></div><span class="stat-card-label">ĐÚNG GIỜ HÔM NAY</span><div class="stat-card-value">${onTime} <span class="stat-card-unit">/ ${attendance.length}</span></div></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon" style="background:#fff3e0"><span class="material-icons-outlined" style="color:#e65100">schedule</span></div></div><span class="stat-card-label">ĐI MUỘN</span><div class="stat-card-value">${String(late).padStart(2, '0')} <span class="stat-card-unit">nhân viên</span></div></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">event_busy</span></div></div><span class="stat-card-label">NGHỈ PHÉP</span><div class="stat-card-value">${String(leave).padStart(2, '0')} <span class="stat-card-unit">có phép</span></div></div>
            <div class="stat-card stat-card--highlight"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">cancel</span></div></div><span class="stat-card-label">VẮNG MẶT</span><div class="stat-card-value">${String(absent).padStart(2, '0')} <span class="stat-card-unit">không phép</span></div></div>`;
    }

    // Charts
    const weeklyChart = document.getElementById('weeklyChart');
    if (weeklyChart) {
        MOCK_DATA.weeklyAttendance.forEach((d, i) => {
            const isActive = d.day === 'T6';
            weeklyChart.innerHTML += `<div class="chart-bar-item"><div class="chart-bar ${isActive ? 'active' : ''}" style="height:${d.value}%;--i:${i}"><div class="chart-bar-tooltip">${d.value}%</div></div><span class="chart-bar-label ${isActive ? 'active' : ''}">${d.day}</span></div>`;
        });
    }

    const lateRateBars = document.getElementById('lateRateBars');
    if (lateRateBars) {
        MOCK_DATA.lateRateByDept.forEach(d => {
            lateRateBars.innerHTML += `<div class="h-bar-item"><div class="h-bar-header"><span class="h-bar-label">${d.dept}</span><span class="h-bar-value" style="color:${d.color}">${d.rate}%</span></div><div class="h-bar-track"><div class="h-bar-fill" style="width:${d.rate * 4}%;background:${d.color}"></div></div></div>`;
        });
    }

    // Table
    function renderTable() {
        const tbody = document.getElementById('attendanceTable');
        const paginationEl = document.getElementById('pagination');
        if (!tbody) return;

        let data = HRM.filterData(attendance, searchTerm, filters, ['empName', 'department', 'empId']);
        const pag = HRM.paginate(data, currentPage, 8);

        if (pag.items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><span class="empty-state-icon material-icons-outlined">fingerprint</span><h3>Không có dữ liệu chấm công</h3></div></td></tr>`;
        } else {
            const sc = { 'Đúng giờ': '#10B981', 'Đi muộn': '#F59E0B', 'Nghỉ phép': '#8B5CF6', 'Vắng mặt': '#EF4444' };
            tbody.innerHTML = pag.items.map(a => `
                <tr>
                    <td><div class="table-user"><div class="table-avatar" style="background:${a.avatarColor}">${a.avatar}</div><div><div class="table-user-name">${a.empName}</div><div class="table-user-sub">ID: ${a.empId}</div></div></div></td>
                    <td>${a.department}</td>
                    <td style="font-weight:600;color:${a.status === 'Đi muộn' ? '#EF4444' : 'var(--n-700)'}">${a.checkIn}</td>
                    <td style="font-weight:600">${a.checkOut}</td>
                    <td>${a.totalHours}</td>
                    <td><span class="status-badge" style="background:${sc[a.status]}15;color:${sc[a.status]}">${a.status}</span></td>
                    <td><button class="table-action-btn" onclick="window.editAtt('${a.id}')" title="Chỉnh sửa" aria-label="Chỉnh sửa"><span class="material-icons-outlined">edit</span></button></td>
                </tr>`).join('');
        }
        if (paginationEl) HRM.renderPagination(paginationEl, pag, (p) => { currentPage = p; renderTable(); });
    }

    // Add attendance
    function attFormHTML(rec = {}) {
        const empOpts = MOCK_DATA.employees.filter(e => e.status !== 'Nghỉ việc').map(e => `<option value="${e.id}" ${rec.empId === e.id ? 'selected' : ''}>${e.name} (${e.id})</option>`).join('');
        return `<form id="attForm">
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Nhân viên *</label><select class="modal-form-select" name="empId"><option value="">Chọn nhân viên</option>${empOpts}</select></div>
                <div class="modal-form-group"><label class="modal-form-label">Ngày</label><input class="modal-form-input" name="date" type="date" value="${rec.date || new Date().toISOString().split('T')[0]}"></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Giờ vào</label><input class="modal-form-input" name="checkIn" type="time" value="${rec.checkIn || '08:00'}"></div>
                <div class="modal-form-group"><label class="modal-form-label">Giờ ra</label><input class="modal-form-input" name="checkOut" type="time" value="${rec.checkOut || '17:00'}"></div>
            </div>
            <div class="modal-form-group"><label class="modal-form-label">Trạng thái</label><select class="modal-form-select" name="status">
                <option value="Đúng giờ" ${rec.status === 'Đúng giờ' ? 'selected' : ''}>Đúng giờ</option>
                <option value="Đi muộn" ${rec.status === 'Đi muộn' ? 'selected' : ''}>Đi muộn</option>
                <option value="Nghỉ phép" ${rec.status === 'Nghỉ phép' ? 'selected' : ''}>Nghỉ phép</option>
                <option value="Vắng mặt" ${rec.status === 'Vắng mặt' ? 'selected' : ''}>Vắng mặt</option>
            </select></div>
        </form>`;
    }

    function calcTotalHours(checkIn, checkOut) {
        if (!checkIn || !checkOut || checkIn === '--:--' || checkOut === '--:--') return '--';
        const [h1, m1] = checkIn.split(':').map(Number);
        const [h2, m2] = checkOut.split(':').map(Number);
        const total = (h2 * 60 + m2) - (h1 * 60 + m1);
        if (total <= 0) return '--';
        return `${Math.floor(total / 60)}h ${total % 60}m`;
    }

    document.getElementById('btnAddAtt')?.addEventListener('click', () => {
        HRM.modal({
            title: 'Thêm chấm công', size: 'md', confirmText: 'Lưu', content: attFormHTML(),
            onConfirm() {
                const form = document.getElementById('attForm');
                const fd = new FormData(form);
                if (!fd.get('empId')) { showToast('Vui lòng chọn nhân viên', 'error'); return; }
                const emp = MOCK_DATA.employees.find(e => e.id === fd.get('empId'));
                const checkIn = fd.get('checkIn') || '--:--';
                const checkOut = fd.get('checkOut') || '--:--';
                const newA = { id: HRM.generateId('ATT'), empId: emp.id, empName: emp.name, department: emp.department, date: fd.get('date'), checkIn, checkOut, totalHours: calcTotalHours(checkIn, checkOut), status: fd.get('status'), avatar: emp.avatar, avatarColor: emp.avatarColor };
                attendance.unshift(newA); renderStats(); renderTable(); HRM.closeModal(); showToast(`Đã thêm chấm công cho ${emp.name}`, 'success');
            }
        });
    });

    // Edit attendance
    window.editAtt = function (id) {
        const rec = attendance.find(a => a.id === id);
        if (!rec) return;
        HRM.modal({
            title: 'Sửa chấm công', size: 'md', confirmText: 'Cập nhật', content: attFormHTML(rec),
            onConfirm() {
                const fd = new FormData(document.getElementById('attForm'));
                rec.checkIn = fd.get('checkIn') || '--:--';
                rec.checkOut = fd.get('checkOut') || '--:--';
                rec.totalHours = calcTotalHours(rec.checkIn, rec.checkOut);
                rec.status = fd.get('status');
                rec.date = fd.get('date');
                renderStats(); renderTable(); HRM.closeModal(); showToast('Đã cập nhật chấm công', 'success');
            }
        });
    };

    // Export
    document.getElementById('btnExport')?.addEventListener('click', () => {
        HRM.exportCSV(attendance, 'chamcong.csv', [
            { key: 'empId', label: 'Mã NV' }, { key: 'empName', label: 'Họ tên' }, { key: 'department', label: 'Bộ phận' },
            { key: 'date', label: 'Ngày' }, { key: 'checkIn', label: 'Giờ vào' }, { key: 'checkOut', label: 'Giờ ra' },
            { key: 'totalHours', label: 'Tổng giờ' }, { key: 'status', label: 'Trạng thái' }
        ]);
    });

    renderStats();
    renderTable();
});
