/* ============================================
   HRM Portal — Reports Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    // Stats
    const totalReports = MOCK_DATA.reports.length;
    const thisMonth = MOCK_DATA.reports.filter(r => r.date.includes('Tháng 11')).length;

    const statsEl = document.getElementById('reportStats');
    if (statsEl) {
        statsEl.innerHTML = `
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">description</span></div></div><span class="stat-card-label">Tổng số báo cáo</span><span class="stat-card-value">${totalReports}</span></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">insert_drive_file</span></div><span class="stat-badge stat-badge--up">Mới</span></div><span class="stat-card-label">Báo cáo tháng này</span><span class="stat-card-value">${thisMonth}</span></div>
            <div class="stat-card"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">account_balance_wallet</span></div></div><span class="stat-card-label">Quỹ lương T11</span><span class="stat-card-value">1.8B VNĐ</span></div>
            <div class="stat-card stat-card--highlight"><div class="stat-card-header"><div class="stat-card-icon"><span class="material-icons-outlined">timer</span></div></div><span class="stat-card-label">Tỷ lệ chuyên cần</span><span class="stat-card-value">94.5%</span></div>`;
    }

    // Cost donut chart
    const reportDonut = document.getElementById('reportDonut');
    if (reportDonut) {
        let acc = 0;
        let parts = [];
        MOCK_DATA.deptCostBreakdown.forEach(d => {
            parts.push(`${d.color} ${acc}% ${acc + d.percentage}%`);
            acc += d.percentage;
        });
        reportDonut.style.background = `conic-gradient(${parts.join(', ')})`;
        reportDonut.innerHTML = `<div class="donut-center"><span class="donut-center-value">1.8B</span><span class="donut-center-label">VNĐ</span></div>`;
        const reportLegend = document.getElementById('reportLegend');
        if (reportLegend) {
            MOCK_DATA.deptCostBreakdown.forEach(d => { reportLegend.innerHTML += `<div class="donut-legend-item"><span class="donut-legend-dot" style="background:${d.color}"></span><span class="donut-legend-name">${d.name}</span><span class="donut-legend-value">${d.percentage}%</span></div>`; });
        }
    }

    // Monthly attendance chart
    const monthlyAttChart = document.getElementById('monthlyAttChart');
    if (monthlyAttChart) {
        const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
        months.forEach((m, i) => {
            const val = MOCK_DATA.monthlyAttendanceRate[i];
            const isRecent = i >= 10;
            monthlyAttChart.innerHTML += `<div class="chart-bar-item"><div class="chart-bar ${isRecent ? 'active' : ''}" style="height:${val}%;--i:${i}"><div class="chart-bar-tooltip">${val}%</div></div><span class="chart-bar-label">${m}</span></div>`;
        });
    }

    // M3: Report CSV export helpers
    function exportReportCSV(reportName) {
        const slug = reportName.toLowerCase();
        if (slug.includes('lương') || slug.includes('luong')) {
            HRM.exportCSV(MOCK_DATA.payroll, 'bao-cao-luong.csv', [
                { key: 'empId', label: 'Mã NV' }, { key: 'empName', label: 'Họ tên' },
                { key: 'department', label: 'Phòng ban' }, { key: 'month', label: 'Tháng' },
                { key: 'baseSalary', label: 'Lương CB' }, { key: 'allowance', label: 'Phụ cấp' },
                { key: 'bonus', label: 'Thưởng' }, { key: 'deduction', label: 'Khấu trừ' },
                { key: 'tax', label: 'Thuế' }, { key: 'insurance', label: 'Bảo hiểm' },
                { key: 'net', label: 'Thực lĩnh' }, { key: 'status', label: 'Trạng thái' }
            ]);
        } else if (slug.includes('chuyên cần') || slug.includes('chấm công') || slug.includes('cham cong')) {
            HRM.exportCSV(MOCK_DATA.attendance, 'bao-cao-cham-cong.csv', [
                { key: 'empId', label: 'Mã NV' }, { key: 'empName', label: 'Họ tên' },
                { key: 'department', label: 'Phòng ban' }, { key: 'date', label: 'Ngày' },
                { key: 'checkIn', label: 'Giờ vào' }, { key: 'checkOut', label: 'Giờ ra' },
                { key: 'totalHours', label: 'Tổng giờ' }, { key: 'status', label: 'Trạng thái' }
            ]);
        } else {
            HRM.exportCSV(MOCK_DATA.employees, 'bao-cao-nhan-su.csv', [
                { key: 'id', label: 'Mã NV' }, { key: 'name', label: 'Họ tên' },
                { key: 'department', label: 'Phòng ban' }, { key: 'position', label: 'Chức vụ' },
                { key: 'status', label: 'Trạng thái' }, { key: 'email', label: 'Email' },
                { key: 'phone', label: 'SĐT' }, { key: 'joinDate', label: 'Ngày vào làm' },
                { key: 'salary', label: 'Lương' }
            ]);
        }
    }

    // Report table
    const reportTable = document.getElementById('reportTable');
    if (reportTable) {
        MOCK_DATA.reports.forEach((r, idx) => {
            reportTable.innerHTML += `<tr>
                <td><div class="table-user"><div style="width:36px;height:36px;border-radius:8px;background:${r.iconColor}15;display:flex;align-items:center;justify-content:center"><span class="material-icons-outlined" style="color:${r.iconColor};font-size:18px">${r.icon}</span></div><div class="table-user-name">${r.name}</div></div></td>
                <td>${r.date}</td>
                <td><span class="status-badge" style="background:${r.formatColor}15;color:${r.formatColor}">${r.format}</span></td>
                <td><div class="table-user"><div class="table-avatar" style="background:${r.avatarColor}">${r.avatar}</div><span>${r.creator}</span></div></td>
                <td><button class="btn-outline" style="padding:4px 12px;font-size:11px" aria-label="Tải xuống ${r.name}" data-report-idx="${idx}">TẢI XUỐNG</button></td>
            </tr>`;
        });

        // Attach download handlers
        reportTable.querySelectorAll('[data-report-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
                const report = MOCK_DATA.reports[parseInt(btn.dataset.reportIdx)];
                exportReportCSV(report.name);
            });
        });
    }

    // Create report modal
    document.getElementById('btnCreateReport')?.addEventListener('click', () => {
        HRM.modal({
            title: 'Tạo báo cáo mới', size: 'md', confirmText: 'Tạo báo cáo', content: `<form id="reportForm">
            <div class="modal-form-group"><label class="modal-form-label">Tên báo cáo *</label><input class="modal-form-input" name="name" placeholder="VD: Báo cáo lương Tháng 12"></div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Loại báo cáo</label><select class="modal-form-select" name="type"><option>Báo cáo lương</option><option>Báo cáo chấm công</option><option>Báo cáo nhân sự</option><option>Báo cáo tổng hợp</option></select></div>
                <div class="modal-form-group"><label class="modal-form-label">Định dạng</label><select class="modal-form-select" name="format"><option>EXCEL</option><option>PDF</option></select></div>
            </div>
            <div class="modal-form-row">
                <div class="modal-form-group"><label class="modal-form-label">Từ ngày</label><input class="modal-form-input" name="from" type="date" value="2024-11-01"></div>
                <div class="modal-form-group"><label class="modal-form-label">Đến ngày</label><input class="modal-form-input" name="to" type="date" value="2024-11-30"></div>
            </div>
        </form>`,
            onConfirm() {
                const fd = new FormData(document.getElementById('reportForm'));
                if (!fd.get('name')) { showToast('Vui lòng nhập tên báo cáo', 'error'); return; }
                HRM.closeModal(); showToast(`Đang tạo "${fd.get('name')}"... Báo cáo sẽ sẵn sàng trong vài giây.`, 'success');
            }
        });
    });

    // M3: Export all — download combined summary CSV
    document.getElementById('btnExportAll')?.addEventListener('click', () => {
        // Export all employees as comprehensive report
        const allData = MOCK_DATA.employees.map(emp => {
            const pay = MOCK_DATA.payroll.find(p => p.empId === emp.id);
            const att = MOCK_DATA.attendance.find(a => a.empId === emp.id);
            return {
                id: emp.id, name: emp.name, department: emp.department, position: emp.position,
                status: emp.status, email: emp.email, phone: emp.phone, joinDate: emp.joinDate,
                salary: emp.salary, netPay: pay ? pay.net : '', payStatus: pay ? pay.status : '',
                lastCheckIn: att ? att.checkIn : '', lastCheckOut: att ? att.checkOut : '',
                attendanceStatus: att ? att.status : ''
            };
        });
        HRM.exportCSV(allData, 'bao-cao-tong-hop.csv', [
            { key: 'id', label: 'Mã NV' }, { key: 'name', label: 'Họ tên' },
            { key: 'department', label: 'Phòng ban' }, { key: 'position', label: 'Chức vụ' },
            { key: 'status', label: 'Trạng thái' }, { key: 'email', label: 'Email' },
            { key: 'phone', label: 'SĐT' }, { key: 'joinDate', label: 'Ngày vào làm' },
            { key: 'salary', label: 'Lương CB' }, { key: 'netPay', label: 'Thực lĩnh' },
            { key: 'payStatus', label: 'TT Lương' }, { key: 'lastCheckIn', label: 'Giờ vào' },
            { key: 'lastCheckOut', label: 'Giờ ra' }, { key: 'attendanceStatus', label: 'TT Chấm công' }
        ]);
    });
});
