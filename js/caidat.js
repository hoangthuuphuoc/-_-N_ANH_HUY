/* ============================================
   HRM Portal — Settings Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    HRM.init();

    // Populate company form
    const ci = MOCK_DATA.companyInfo;
    const cName = document.getElementById('cName');
    const cTax = document.getElementById('cTax');
    const cAddr = document.getElementById('cAddr');
    const cPhone = document.getElementById('cPhone');
    const cEmail = document.getElementById('cEmail');
    const cWeb = document.getElementById('cWeb');

    if (cName) cName.value = ci.name;
    if (cTax) cTax.value = ci.taxCode;
    if (cAddr) cAddr.value = ci.address;
    if (cPhone) cPhone.value = ci.phone;
    if (cEmail) cEmail.value = ci.email;
    if (cWeb) cWeb.value = ci.website;

    // Save company info
    document.getElementById('companyForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        MOCK_DATA.companyInfo.name = fd.get('name');
        MOCK_DATA.companyInfo.address = fd.get('address');
        MOCK_DATA.companyInfo.phone = fd.get('phone');
        MOCK_DATA.companyInfo.email = fd.get('email');
        MOCK_DATA.companyInfo.website = fd.get('website');
        MOCK_DATA.companyInfo.taxCode = fd.get('taxCode');
        showToast('Đã lưu thông tin công ty thành công!', 'success');
    });

    // Render roles
    const roleGrid = document.getElementById('roleGrid');
    if (roleGrid) {
        MOCK_DATA.roles.forEach(r => {
            roleGrid.innerHTML += `
                <div class="role-card">
                    <div class="role-card-header">
                        <div class="role-card-dot" style="background:${r.color}"></div>
                        <span class="role-card-name">${r.name}</span>
                    </div>
                    <div class="role-card-desc">${r.description}</div>
                    <div class="role-card-perms">Quyền: ${r.permissions}</div>
                    <div class="role-card-count">${r.userCount} người dùng</div>
                </div>`;
        });
    }
});
