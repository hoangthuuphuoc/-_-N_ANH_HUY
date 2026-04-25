/* ============================================
   HRM Portal — Dashboard Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();
    const stats = MOCK_DATA.dashboardStats;

    // Skeleton loading → real data
    const statCards = document.getElementById('statCards');
    if (!statCards) return;

    HRM.showSkeleton(statCards, 4);
    setTimeout(() => {
        statCards.innerHTML = `
            <div class="stat-card" style="--i:0">
                <div class="stat-card-header">
                    <div class="stat-card-icon"><span class="material-icons-outlined">groups</span></div>
                    <span class="stat-badge stat-badge--up">+${stats.newThisMonth}</span>
                </div>
                <span class="stat-card-label">Tổng nhân viên</span>
                <span class="stat-card-value">${stats.totalEmployees}</span>
            </div>
            <div class="stat-card" style="--i:1">
                <div class="stat-card-header">
                    <div class="stat-card-icon"><span class="material-icons-outlined">work</span></div>
                    <span class="stat-badge stat-badge--active">Đang làm việc</span>
                </div>
                <span class="stat-card-label">Hợp đồng hoạt động</span>
                <span class="stat-card-value">${stats.activeContracts}</span>
            </div>
            <div class="stat-card" style="--i:2">
                <div class="stat-card-header">
                    <div class="stat-card-icon"><span class="material-icons-outlined">apartment</span></div>
                </div>
                <span class="stat-card-label">Số phòng ban</span>
                <span class="stat-card-value">${stats.departments}</span>
            </div>
            <div class="stat-card stat-card--highlight" style="--i:3">
                <div class="stat-card-header">
                    <div class="stat-card-icon"><span class="material-icons-outlined">campaign</span></div>
                </div>
                <span class="stat-card-label">Thông báo chưa đọc</span>
                <span class="stat-card-value">${stats.unreadNotifications}</span>
            </div>`;
    }, 600);

    // Render bar chart
    const hrChart = document.getElementById('hrChart');
    if (hrChart) {
        const maxVal = Math.max(...MOCK_DATA.monthlyHR.map(m => m.value));
        MOCK_DATA.monthlyHR.forEach((m, i) => {
            const pct = (m.value / maxVal) * 100;
            const isActive = m.month === 'T11';
            hrChart.innerHTML += `
                <div class="chart-bar-item">
                    <div class="chart-bar ${isActive ? 'active' : ''}" style="height:${pct}%;--i:${i}">
                        <div class="chart-bar-tooltip">${m.value}</div>
                    </div>
                    <span class="chart-bar-label ${isActive ? 'active' : ''}">${m.month}</span>
                </div>`;
        });
    }

    // Render donut chart
    const deptDonut = document.getElementById('deptDonut');
    const deptData = MOCK_DATA.departments;
    if (deptDonut && deptData) {
        const totalEmp = deptData.reduce((s, d) => s + d.employeeCount, 0);
        let accumulated = 0;
        let gradientParts = [];
        deptData.forEach(d => {
            const pct = (d.employeeCount / totalEmp) * 100;
            gradientParts.push(`${d.color} ${accumulated}% ${accumulated + pct}%`);
            accumulated += pct;
        });
        deptDonut.style.background = `conic-gradient(${gradientParts.join(', ')})`;
        deptDonut.innerHTML = `<div class="donut-center"><span class="donut-center-value">${deptData.length}</span><span class="donut-center-label">PHÒNG BAN</span></div>`;

        // Render donut legend
        const deptLegend = document.getElementById('deptLegend');
        if (deptLegend) {
            deptData.forEach(d => {
                const pct = Math.round((d.employeeCount / totalEmp) * 100);
                deptLegend.innerHTML += `
                    <div class="donut-legend-item">
                        <span class="donut-legend-dot" style="background:${d.color}"></span>
                        <span class="donut-legend-name">${d.name} (${d.employeeCount})</span>
                        <span class="donut-legend-value">${pct}%</span>
                    </div>`;
            });
        }
    }

    // Render activity table
    const activityTable = document.getElementById('activityTable');
    if (activityTable) {
        MOCK_DATA.recentActivities.forEach(a => {
            activityTable.innerHTML += `
                <tr>
                    <td>
                        <div class="table-user">
                            <div class="table-avatar" style="background:${a.avatarColor}">${a.avatar}</div>
                            <div>
                                <div class="table-user-name">${a.name}</div>
                                <div class="table-user-sub">${a.role}</div>
                            </div>
                        </div>
                    </td>
                    <td>${a.action}</td>
                    <td>${a.time}</td>
                    <td><span class="status-badge" style="background:${a.statusColor}20;color:${a.statusColor}">${a.status}</span></td>
                    <td>
                        <button class="table-action-btn" onclick="window.location.href='nhanvien.html'" title="Tới trang nhân viên" aria-label="Tới trang nhân viên"><span class="material-icons-outlined">chevron_right</span></button>
                    </td>
                </tr>`;
        });
    }

    // Global search
    const globalSearchInput = document.getElementById('globalSearch');
    if (globalSearchInput) {
        globalSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const q = globalSearchInput.value.trim();
                if (q.length >= 2) {
                    window.location.href = 'nhanvien.html?search=' + encodeURIComponent(q);
                } else {
                    showToast('Vui lòng nhập ít nhất 2 ký tự để tìm kiếm', 'warning');
                }
            }
        });
        globalSearchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            if (q.length < 2) return;
            const results = MOCK_DATA.employees.filter(emp =>
                emp.name.toLowerCase().includes(q) || emp.id.toLowerCase().includes(q) || emp.department.toLowerCase().includes(q)
            );
            if (results.length > 0) {
                showToast(`Tìm thấy ${results.length} nhân viên — nhấn Enter để xem`, 'info');
            }
        });
    }
});
