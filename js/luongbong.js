/* ============================================
   HRM Portal — Payroll Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    let payroll = [...MOCK_DATA.payroll];
    let currentPage = 1, searchTerm = '', filters = {};

    // Department filter
    const filterDept = document.getElementById('filterDept');
    if (filterDept) {
        MOCK_DATA.departments.forEach(d => {
            filterDept.innerHTML += `<option value="${d.name}">${d.name}</option>`;
        });
        filterDept.addEventListener('change', (e) => { filters.department = e.target.value; currentPage = 1; renderTable(); });
    }

    document.getElementById('searchInput')?.addEventListener('input', (e) => { searchTerm = e.target.value; currentPage = 1; renderTable(); });
    document.getElementById('filterStatus')?.addEventListener('change', (e) => { filters.status = e.target.value; currentPage = 1; renderTable(); });

    // Stats
    function renderStats() {
        const statsEl = document.getElementById('payrollStats');
        if (!statsEl) return;
        const totalGross = payroll.reduce((s, p) => s + p.baseSalary + p.allowance + p.bonus - p.deduction, 0);
        const totalTax = payroll.reduce((s, p) => s + p.tax, 0);
        const totalInsurance = payroll.reduce((s, p) => s + p.insurance, 0);
        const totalNet = payroll.reduce((s, p) => s + p.net, 0);
        statsEl.innerHTML = `
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">account_balance</span></div><span class="stat-badge stat-badge--up">+4.2%</span></div><span class="stat-card-label">Tổng quỹ lương</span><span class="stat-card-value">${(totalGross / 1000000000).toFixed(2)}B</span></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">receipt_long</span></div></div><span class="stat-card-label">Thuế thu nhập</span><span class="stat-card-value">${(totalTax / 1000000).toFixed(0)}M</span></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">health_and_safety</span></div></div><span class="stat-card-label">Bảo hiểm</span><span class="stat-card-value">${(totalInsurance / 1000000).toFixed(0)}M</span></div>
            <div class="stat-card stat-card--highlight"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">savings</span></div></div><span class="stat-card-label">Tổng thực nhận</span><span class="stat-card-value">${(totalNet / 1000000000).toFixed(2)}B</span></div>`;
    }

    // Charts
    function renderCharts() {
        const salaryChart = document.getElementById('salaryChart');
        if (salaryChart) {
            MOCK_DATA.salaryHistory.forEach((m, i) => {
                salaryChart.innerHTML += `<div class="chart-bar-item"><div class="chart-bar" style="height:${m.net}%;--i:${i}"><div class="chart-bar-tooltip">${m.net}%</div></div><span class="chart-bar-label">${m.month}</span></div>`;
            });
        }
        const costDonut = document.getElementById('costDonut');
        if (costDonut) {
            let acc = 0, parts = [];
            MOCK_DATA.costBreakdown.forEach(d => { parts.push(`${d.color} ${acc}% ${acc + d.percentage}%`); acc += d.percentage; });
            costDonut.style.background = `conic-gradient(${parts.join(', ')})`;
            costDonut.innerHTML = `<div class="donut-center"><span class="donut-center-value">100%</span><span class="donut-center-label">PHÂN BỔ</span></div>`;
            const costLegend = document.getElementById('costLegend');
            if (costLegend) {
                MOCK_DATA.costBreakdown.forEach(d => { costLegend.innerHTML += `<div class="donut-legend-item"><span class="donut-legend-dot" style="background:${d.color}"></span><span class="donut-legend-name">${d.name}</span><span class="donut-legend-value">${d.percentage}%</span></div>`; });
            }
        }
    }

    // Table
    function renderTable() {
        const tbody = document.getElementById('payrollTable');
        const paginationEl = document.getElementById('pagination');
        if (!tbody) return;

        let data = HRM.filterData(payroll, searchTerm, filters, ['empName', 'department']);
        const pag = HRM.paginate(data, currentPage, 8);

        if (pag.items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><span class="empty-state-icon material-icons-outlined">payments</span><h3>Không có dữ liệu lương</h3><p>Thử thay đổi bộ lọc.</p></div></td></tr>`;
        } else {
            const sc = { 'Nháp': '#94A3B8', 'Chờ duyệt': '#F59E0B', 'Đã duyệt': '#8B5CF6', 'Đã thanh toán': '#10B981' };
            tbody.innerHTML = pag.items.map(p => `
                <tr>
                    <td><div class="table-user"><div class="table-avatar" style="background:${p.avatarColor}">${p.avatar}</div><div><div class="table-user-name">${p.empName}</div><div class="table-user-sub">${p.department}</div></div></div></td>
                    <td style="font-weight:600">${HRM.formatCurrency(p.baseSalary + p.allowance + p.bonus - p.deduction)}</td>
                    <td style="color:#EF4444;font-weight:600">-${HRM.formatCurrency(p.tax + p.insurance)}</td>
                    <td style="font-weight:700;color:var(--n-900)">${HRM.formatCurrency(p.net)}</td>
                    <td><span class="status-badge" style="background:${sc[p.status]}20;color:${sc[p.status]}">${p.status}</span></td>
                    <td><div class="table-actions">
                        <button class="table-action-btn" onclick="window.viewPayslip('${p.id}')" title="Xem" aria-label="Xem"><span class="material-icons-outlined">visibility</span></button>
                        ${p.status === 'Chờ duyệt' ? `<button class="table-action-btn" onclick="window.approvePayroll('${p.id}')" title="Duyệt" aria-label="Duyệt"><span class="material-icons-outlined">check_circle</span></button>` : ''}
                        ${p.status === 'Đã duyệt' ? `<button class="table-action-btn" onclick="window.payPayroll('${p.id}')" title="Thanh toán" aria-label="Thanh toán"><span class="material-icons-outlined">payments</span></button>` : ''}
                    </div></td>
                </tr>`).join('');
        }
        if (paginationEl) HRM.renderPagination(paginationEl, pag, (p) => { currentPage = p; renderTable(); });
    }

    // View payslip
    window.viewPayslip = function (id) {
        const p = payroll.find(x => x.id === id);
        if (!p) return;
        const gross = p.baseSalary + p.allowance + p.bonus - p.deduction;
        HRM.modal({
            title: `Phiếu lương - ${p.empName}`, type: 'detail', size: 'md', content: `
            <div style="border:1.5px solid var(--n-150);border-radius:12px;padding:20px">
                <div style="text-align:center;margin-bottom:16px"><h3 style="color:var(--n-900)">${p.empName}</h3><p style="color:var(--n-400);font-size:13px">${p.department} · Tháng ${p.month.split('-')[1]}/${p.month.split('-')[0]}</p></div>
                <table style="width:100%;font-size:14px"><tbody>
                    <tr><td style="padding:8px 0;color:var(--n-500)">Lương cơ bản</td><td style="text-align:right;font-weight:600">${HRM.formatCurrency(p.baseSalary)}</td></tr>
                    <tr><td style="padding:8px 0;color:var(--n-500)">Phụ cấp</td><td style="text-align:right;font-weight:600;color:#10B981">+${HRM.formatCurrency(p.allowance)}</td></tr>
                    <tr><td style="padding:8px 0;color:var(--n-500)">Thưởng</td><td style="text-align:right;font-weight:600;color:#10B981">+${HRM.formatCurrency(p.bonus)}</td></tr>
                    <tr><td style="padding:8px 0;color:var(--n-500)">Khấu trừ</td><td style="text-align:right;font-weight:600;color:#EF4444">-${HRM.formatCurrency(p.deduction)}</td></tr>
                    <tr style="border-top:1px solid var(--n-150)"><td style="padding:8px 0;font-weight:700">GROSS</td><td style="text-align:right;font-weight:700">${HRM.formatCurrency(gross)}</td></tr>
                    <tr><td style="padding:8px 0;color:var(--n-500)">Thuế TNCN</td><td style="text-align:right;font-weight:600;color:#EF4444">-${HRM.formatCurrency(p.tax)}</td></tr>
                    <tr><td style="padding:8px 0;color:var(--n-500)">Bảo hiểm</td><td style="text-align:right;font-weight:600;color:#EF4444">-${HRM.formatCurrency(p.insurance)}</td></tr>
                    <tr style="border-top:2px solid var(--accent)"><td style="padding:12px 0;font-weight:800;font-size:16px;color:var(--accent)">THỰC NHẬN</td><td style="text-align:right;font-weight:800;font-size:16px;color:var(--accent)">${HRM.formatCurrency(p.net)} VNĐ</td></tr>
                </tbody></table>
            </div>` });
    };

    // Approve payroll
    window.approvePayroll = function (id) {
        const p = payroll.find(x => x.id === id);
        if (!p) return;
        HRM.confirm('Duyệt bảng lương', `Xác nhận duyệt bảng lương cho <strong>${p.empName}</strong>?`, () => {
            p.status = 'Đã duyệt'; renderTable(); showToast(`Đã duyệt bảng lương ${p.empName}`, 'success');
        });
    };

    // Pay payroll
    window.payPayroll = function (id) {
        const p = payroll.find(x => x.id === id);
        if (!p) return;
        HRM.confirm('Thanh toán lương', `Xác nhận thanh toán <strong>${HRM.formatCurrency(p.net)} VNĐ</strong> cho <strong>${p.empName}</strong>?`, () => {
            p.status = 'Đã thanh toán'; renderTable(); renderStats(); showToast(`Đã thanh toán lương ${p.empName}`, 'success');
        });
    };

    // Add payroll
    document.getElementById('btnAddPayroll')?.addEventListener('click', () => {
        const empOptions = MOCK_DATA.employees.filter(e => e.status === 'Đang làm').map(e => `<option value="${e.id}" data-salary="${e.salary}" data-name="${e.name}" data-dept="${e.department}">${e.name} (${e.id})</option>`).join('');
        HRM.modal({
            title: 'Tạo bảng lương mới', size: 'lg', confirmText: 'Tạo', content: `<form id="payForm">
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Nhân viên *</label><select class="modal-form-select" name="empId" id="payEmpSelect"><option value="">Chọn nhân viên</option>${empOptions}</select></div>
                <div class="modal-form-group"><label class="modal-form-label">Tháng *</label><input class="modal-form-input" name="month" type="month" value="2024-11"></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Lương cơ bản</label><input class="modal-form-input" name="baseSalary" type="number" id="payBase"></div>
                <div class="modal-form-group"><label class="modal-form-label">Phụ cấp</label><input class="modal-form-input" name="allowance" type="number" value="0"></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Thưởng</label><input class="modal-form-input" name="bonus" type="number" value="0"></div>
                <div class="modal-form-group"><label class="modal-form-label">Khấu trừ</label><input class="modal-form-input" name="deduction" type="number" value="0"></div>
            </div>
        </form>`,
            onConfirm() {
                const form = document.getElementById('payForm');
                const fd = new FormData(form);
                if (!fd.get('empId')) { showToast('Vui lòng chọn nhân viên', 'error'); return; }
                const sel = document.getElementById('payEmpSelect');
                const opt = sel.options[sel.selectedIndex];
                const base = parseInt(fd.get('baseSalary')) || 0;
                const allow = parseInt(fd.get('allowance')) || 0;
                const bonus = parseInt(fd.get('bonus')) || 0;
                const deduct = parseInt(fd.get('deduction')) || 0;
                const gross = base + allow + bonus - deduct;
                const tax = Math.round(gross * 0.1);
                const ins = Math.round(base * 0.105);
                const net = gross - tax - ins;
                const newP = { id: HRM.generateId('PAY'), empId: fd.get('empId'), empName: opt.dataset.name, department: opt.dataset.dept, month: fd.get('month'), baseSalary: base, allowance: allow, bonus, deduction: deduct, tax, insurance: ins, net, status: 'Nháp', avatar: opt.dataset.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(), avatarColor: '#818CF8' };
                payroll.push(newP); renderStats(); renderTable(); HRM.closeModal(); showToast(`Đã tạo bảng lương cho ${newP.empName}`, 'success');
            }
        });

        // Auto-fill salary
        document.getElementById('payEmpSelect')?.addEventListener('change', function () {
            const opt = this.options[this.selectedIndex];
            document.getElementById('payBase').value = opt.dataset.salary || '';
        });
    });

    // Export
    document.getElementById('btnExport')?.addEventListener('click', () => {
        HRM.exportCSV(payroll, 'luongbong.csv', [
            { key: 'empId', label: 'Mã NV' }, { key: 'empName', label: 'Họ tên' }, { key: 'department', label: 'Phòng ban' },
            { key: 'baseSalary', label: 'Lương CB' }, { key: 'allowance', label: 'Phụ cấp' }, { key: 'bonus', label: 'Thưởng' },
            { key: 'deduction', label: 'Khấu trừ' }, { key: 'tax', label: 'Thuế' }, { key: 'insurance', label: 'BH' }, { key: 'net', label: 'Thực nhận' }, { key: 'status', label: 'Trạng thái' }
        ]);
    });

    renderStats();
    renderCharts();
    renderTable();
});
