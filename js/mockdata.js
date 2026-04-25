/* ============================================
   HRM Portal - Comprehensive Mock Data
   Full datasets for all modules
   ============================================ */

const MOCK_DATA = {

    // ========================================
    // USERS (Login accounts)
    // ========================================
    users: [
        { id: 1, email: 'admin@company.com', password: 'admin123', fullname: 'Admin User', role: 'SYSTEM ADMINISTRATOR', avatar: 'AU', phone: '090 123 4567' },
        { id: 2, email: 'hr@company.com', password: 'hr1234', fullname: 'Nguyễn Thu Hà', role: 'HR Manager', avatar: 'NH', phone: '091 234 5678' },
        { id: 3, email: 'test@company.com', password: '123456', fullname: 'Trần Văn Test', role: 'Developer', avatar: 'TT', phone: '092 345 6789' }
    ],

    // ========================================
    // DEPARTMENTS
    // ========================================
    departments: [
        { id: 'DEPT-01', name: 'Kỹ thuật', manager: 'Lê Văn Nam', managerEmpId: 'EMP-001', employeeCount: 45, description: 'Phát triển phần mềm và hạ tầng kỹ thuật', color: '#6C3CE0' },
        { id: 'DEPT-02', name: 'Tiếp thị', manager: 'Sarah Chen', managerEmpId: 'EMP-002', employeeCount: 32, description: 'Marketing, truyền thông và xây dựng thương hiệu', color: '#0ECDB9' },
        { id: 'DEPT-03', name: 'Vận hành', manager: 'Michael Vance', managerEmpId: 'EMP-003', employeeCount: 28, description: 'Quản lý vận hành và hậu cần', color: '#FF6B6B' },
        { id: 'DEPT-04', name: 'Nhân sự', manager: 'Nguyễn Thu Hà', managerEmpId: 'EMP-004', employeeCount: 15, description: 'Quản lý nguồn nhân lực và phúc lợi', color: '#FFB830' },
        { id: 'DEPT-05', name: 'Kinh doanh', manager: 'Phạm Hoàng Anh', managerEmpId: 'EMP-005', employeeCount: 38, description: 'Kinh doanh và phát triển khách hàng', color: '#A855F7' },
        { id: 'DEPT-06', name: 'Tài chính', manager: 'Đỗ Minh Tuấn', managerEmpId: 'EMP-006', employeeCount: 12, description: 'Kế toán, tài chính và thuế', color: '#3B82F6' }
    ],

    // ========================================
    // EMPLOYEES (20 records)
    // ========================================
    employees: [
        { id: 'EMP-001', name: 'Lê Văn Nam', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'Lead Developer', status: 'Đang làm', email: 'nam.le@company.com', phone: '0901 234 567', joinDate: '2020-03-15', avatar: 'LN', avatarColor: '#818CF8', salary: 45000000 },
        { id: 'EMP-002', name: 'Sarah Chen', department: 'Tiếp thị', departmentId: 'DEPT-02', position: 'Marketing Director', status: 'Đang làm', email: 'sarah.c@company.com', phone: '0912 345 678', joinDate: '2019-08-01', avatar: 'SC', avatarColor: '#38BDF8', salary: 42000000 },
        { id: 'EMP-003', name: 'Michael Vance', department: 'Vận hành', departmentId: 'DEPT-03', position: 'Trưởng nhóm Hậu cần', status: 'Nghỉ phép', email: 'vance.ops@company.com', phone: '0923 456 789', joinDate: '2021-01-10', avatar: 'MV', avatarColor: '#34D399', salary: 35000000 },
        { id: 'EMP-004', name: 'Nguyễn Thu Hà', department: 'Nhân sự', departmentId: 'DEPT-04', position: 'HR Manager', status: 'Đang làm', email: 'ha.nguyen@company.com', phone: '0934 567 890', joinDate: '2018-05-20', avatar: 'NH', avatarColor: '#FB923C', salary: 38000000 },
        { id: 'EMP-005', name: 'Phạm Hoàng Anh', department: 'Kinh doanh', departmentId: 'DEPT-05', position: 'Sales Director', status: 'Đang làm', email: 'anh.pham@company.com', phone: '0945 678 901', joinDate: '2019-11-03', avatar: 'PA', avatarColor: '#A78BFA', salary: 40000000 },
        { id: 'EMP-006', name: 'Đỗ Minh Tuấn', department: 'Tài chính', departmentId: 'DEPT-06', position: 'CFO', status: 'Đang làm', email: 'tuan.do@company.com', phone: '0956 789 012', joinDate: '2017-02-14', avatar: 'DT', avatarColor: '#60A5FA', salary: 50000000 },
        { id: 'EMP-007', name: 'Elena Rodriguez', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'Frontend Architect', status: 'Đang làm', email: 'elena.r@company.com', phone: '0967 890 123', joinDate: '2020-07-22', avatar: 'ER', avatarColor: '#F472B6', salary: 38000000 },
        { id: 'EMP-008', name: 'Trần Phương Linh', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'Senior Developer', status: 'Đang làm', email: 'linh.tran@company.com', phone: '0978 901 234', joinDate: '2021-04-08', avatar: 'TL', avatarColor: '#818CF8', salary: 35000000 },
        { id: 'EMP-009', name: 'Nguyễn Văn An', department: 'Nhân sự', departmentId: 'DEPT-04', position: 'HR Specialist', status: 'Đang làm', email: 'an.nguyen@company.com', phone: '0989 012 345', joinDate: '2022-01-15', avatar: 'NA', avatarColor: '#38BDF8', salary: 22000000 },
        { id: 'EMP-010', name: 'Lê Thị Mai', department: 'Tiếp thị', departmentId: 'DEPT-02', position: 'Content Manager', status: 'Thử việc', email: 'mai.le@company.com', phone: '0990 123 456', joinDate: '2024-09-01', avatar: 'LM', avatarColor: '#FB923C', salary: 18000000 },
        { id: 'EMP-011', name: 'Trần Minh Quân', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'UI/UX Designer', status: 'Đang làm', email: 'quan.tran@company.com', phone: '0901 234 560', joinDate: '2022-06-01', avatar: 'TQ', avatarColor: '#34D399', salary: 25000000 },
        { id: 'EMP-012', name: 'Vũ Đức Hùng', department: 'Kinh doanh', departmentId: 'DEPT-05', position: 'Account Executive', status: 'Đang làm', email: 'hung.vu@company.com', phone: '0912 345 671', joinDate: '2023-02-20', avatar: 'VH', avatarColor: '#A78BFA', salary: 20000000 },
        { id: 'EMP-013', name: 'Hoàng Thị Lan', department: 'Tài chính', departmentId: 'DEPT-06', position: 'Kế toán trưởng', status: 'Đang làm', email: 'lan.hoang@company.com', phone: '0923 456 782', joinDate: '2019-04-10', avatar: 'HL', avatarColor: '#60A5FA', salary: 32000000 },
        { id: 'EMP-014', name: 'Bùi Quốc Việt', department: 'Vận hành', departmentId: 'DEPT-03', position: 'Logistics Coordinator', status: 'Nghỉ việc', email: 'viet.bui@company.com', phone: '0934 567 893', joinDate: '2020-11-05', avatar: 'BV', avatarColor: '#F87171', salary: 22000000 },
        { id: 'EMP-015', name: 'Đặng Thanh Tùng', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'DevOps Engineer', status: 'Đang làm', email: 'tung.dang@company.com', phone: '0945 678 904', joinDate: '2021-08-18', avatar: 'DT', avatarColor: '#818CF8', salary: 36000000 },
        { id: 'EMP-016', name: 'Ngô Bích Ngọc', department: 'Tiếp thị', departmentId: 'DEPT-02', position: 'Social Media Specialist', status: 'Đang làm', email: 'ngoc.ngo@company.com', phone: '0956 789 015', joinDate: '2023-05-12', avatar: 'NN', avatarColor: '#F472B6', salary: 18000000 },
        { id: 'EMP-017', name: 'Phan Quốc Dũng', department: 'Kinh doanh', departmentId: 'DEPT-05', position: 'Business Analyst', status: 'Thử việc', email: 'dung.phan@company.com', phone: '0967 890 126', joinDate: '2024-10-01', avatar: 'PD', avatarColor: '#FBBF24', salary: 16000000 },
        { id: 'EMP-018', name: 'Lý Hoàng Minh', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'Backend Developer', status: 'Đang làm', email: 'minh.ly@company.com', phone: '0978 901 237', joinDate: '2022-09-14', avatar: 'LM', avatarColor: '#34D399', salary: 30000000 },
        { id: 'EMP-019', name: 'Cao Thị Hương', department: 'Nhân sự', departmentId: 'DEPT-04', position: 'Recruiter', status: 'Đang làm', email: 'huong.cao@company.com', phone: '0989 012 348', joinDate: '2023-07-01', avatar: 'CH', avatarColor: '#FB923C', salary: 20000000 },
        { id: 'EMP-020', name: 'Alex Rivers', department: 'Kỹ thuật', departmentId: 'DEPT-01', position: 'Senior Backend Dev', status: 'Đang làm', email: 'alex.r@company.com', phone: '0990 123 459', joinDate: '2021-03-05', avatar: 'AR', avatarColor: '#818CF8', salary: 40000000 }
    ],

    // ========================================
    // PAYROLL
    // ========================================
    payroll: [
        { id: 'PAY-001', empId: 'EMP-001', empName: 'Lê Văn Nam', department: 'Kỹ thuật', month: '2024-11', baseSalary: 45000000, allowance: 5000000, bonus: 3000000, deduction: 0, tax: 5300000, insurance: 3975000, net: 43725000, status: 'Đã thanh toán', avatar: 'LN', avatarColor: '#818CF8' },
        { id: 'PAY-002', empId: 'EMP-002', empName: 'Sarah Chen', department: 'Tiếp thị', month: '2024-11', baseSalary: 42000000, allowance: 4000000, bonus: 2000000, deduction: 500000, tax: 4750000, insurance: 3710000, net: 39040000, status: 'Đã thanh toán', avatar: 'SC', avatarColor: '#38BDF8' },
        { id: 'PAY-003', empId: 'EMP-003', empName: 'Michael Vance', department: 'Vận hành', month: '2024-11', baseSalary: 35000000, allowance: 3000000, bonus: 0, deduction: 0, tax: 3800000, insurance: 3090000, net: 31110000, status: 'Đã duyệt', avatar: 'MV', avatarColor: '#34D399' },
        { id: 'PAY-004', empId: 'EMP-004', empName: 'Nguyễn Thu Hà', department: 'Nhân sự', month: '2024-11', baseSalary: 38000000, allowance: 4000000, bonus: 1500000, deduction: 0, tax: 4350000, insurance: 3355000, net: 35795000, status: 'Đã thanh toán', avatar: 'NH', avatarColor: '#FB923C' },
        { id: 'PAY-005', empId: 'EMP-005', empName: 'Phạm Hoàng Anh', department: 'Kinh doanh', month: '2024-11', baseSalary: 40000000, allowance: 5000000, bonus: 5000000, deduction: 1000000, tax: 4900000, insurance: 3535000, net: 40565000, status: 'Chờ duyệt', avatar: 'PA', avatarColor: '#A78BFA' },
        { id: 'PAY-006', empId: 'EMP-006', empName: 'Đỗ Minh Tuấn', department: 'Tài chính', month: '2024-11', baseSalary: 50000000, allowance: 6000000, bonus: 4000000, deduction: 0, tax: 6000000, insurance: 4415000, net: 49585000, status: 'Đã thanh toán', avatar: 'DT', avatarColor: '#60A5FA' },
        { id: 'PAY-007', empId: 'EMP-007', empName: 'Elena Rodriguez', department: 'Kỹ thuật', month: '2024-11', baseSalary: 38000000, allowance: 4000000, bonus: 2000000, deduction: 0, tax: 4400000, insurance: 3355000, net: 36245000, status: 'Đã duyệt', avatar: 'ER', avatarColor: '#F472B6' },
        { id: 'PAY-008', empId: 'EMP-008', empName: 'Trần Phương Linh', department: 'Kỹ thuật', month: '2024-11', baseSalary: 35000000, allowance: 3500000, bonus: 1500000, deduction: 0, tax: 4000000, insurance: 3090000, net: 32910000, status: 'Chờ duyệt', avatar: 'TL', avatarColor: '#818CF8' },
        { id: 'PAY-009', empId: 'EMP-009', empName: 'Nguyễn Văn An', department: 'Nhân sự', month: '2024-11', baseSalary: 22000000, allowance: 2000000, bonus: 500000, deduction: 0, tax: 2450000, insurance: 1943000, net: 20107000, status: 'Nháp', avatar: 'NA', avatarColor: '#38BDF8' },
        { id: 'PAY-010', empId: 'EMP-010', empName: 'Lê Thị Mai', department: 'Tiếp thị', month: '2024-11', baseSalary: 18000000, allowance: 1500000, bonus: 0, deduction: 0, tax: 1950000, insurance: 1590000, net: 15960000, status: 'Nháp', avatar: 'LM', avatarColor: '#FB923C' }
    ],

    // ========================================
    // ATTENDANCE
    // ========================================
    attendance: [
        { id: 'ATT-001', empId: 'EMP-001', empName: 'Lê Văn Nam', department: 'Kỹ thuật', date: '2024-11-20', checkIn: '07:55', checkOut: '17:30', totalHours: '9h 35m', status: 'Đúng giờ', avatar: 'LN', avatarColor: '#818CF8' },
        { id: 'ATT-002', empId: 'EMP-002', empName: 'Sarah Chen', department: 'Tiếp thị', date: '2024-11-20', checkIn: '08:02', checkOut: '17:15', totalHours: '9h 13m', status: 'Đúng giờ', avatar: 'SC', avatarColor: '#38BDF8' },
        { id: 'ATT-003', empId: 'EMP-008', empName: 'Trần Phương Linh', department: 'Kỹ thuật', date: '2024-11-20', checkIn: '08:45', checkOut: '18:00', totalHours: '9h 15m', status: 'Đi muộn', avatar: 'TL', avatarColor: '#818CF8' },
        { id: 'ATT-004', empId: 'EMP-003', empName: 'Michael Vance', department: 'Vận hành', date: '2024-11-20', checkIn: '--:--', checkOut: '--:--', totalHours: '--', status: 'Nghỉ phép', avatar: 'MV', avatarColor: '#34D399' },
        { id: 'ATT-005', empId: 'EMP-009', empName: 'Nguyễn Văn An', department: 'Nhân sự', date: '2024-11-20', checkIn: '08:00', checkOut: '17:05', totalHours: '9h 05m', status: 'Đúng giờ', avatar: 'NA', avatarColor: '#38BDF8' },
        { id: 'ATT-006', empId: 'EMP-011', empName: 'Trần Minh Quân', department: 'Kỹ thuật', date: '2024-11-20', checkIn: '09:10', checkOut: '18:30', totalHours: '9h 20m', status: 'Đi muộn', avatar: 'TQ', avatarColor: '#34D399' },
        { id: 'ATT-007', empId: 'EMP-012', empName: 'Vũ Đức Hùng', department: 'Kinh doanh', date: '2024-11-20', checkIn: '07:50', checkOut: '17:00', totalHours: '9h 10m', status: 'Đúng giờ', avatar: 'VH', avatarColor: '#A78BFA' },
        { id: 'ATT-008', empId: 'EMP-013', empName: 'Hoàng Thị Lan', department: 'Tài chính', date: '2024-11-20', checkIn: '08:05', checkOut: '17:20', totalHours: '9h 15m', status: 'Đúng giờ', avatar: 'HL', avatarColor: '#60A5FA' },
        { id: 'ATT-009', empId: 'EMP-015', empName: 'Đặng Thanh Tùng', department: 'Kỹ thuật', date: '2024-11-20', checkIn: '--:--', checkOut: '--:--', totalHours: '--', status: 'Vắng mặt', avatar: 'DT', avatarColor: '#818CF8' },
        { id: 'ATT-010', empId: 'EMP-016', empName: 'Ngô Bích Ngọc', department: 'Tiếp thị', date: '2024-11-20', checkIn: '07:45', checkOut: '17:00', totalHours: '9h 15m', status: 'Đúng giờ', avatar: 'NN', avatarColor: '#F472B6' },
        { id: 'ATT-011', empId: 'EMP-018', empName: 'Lý Hoàng Minh', department: 'Kỹ thuật', date: '2024-11-20', checkIn: '08:30', checkOut: '17:45', totalHours: '9h 15m', status: 'Đi muộn', avatar: 'LM', avatarColor: '#34D399' },
        { id: 'ATT-012', empId: 'EMP-020', empName: 'Alex Rivers', department: 'Kỹ thuật', date: '2024-11-20', checkIn: '08:00', checkOut: '17:30', totalHours: '9h 30m', status: 'Đúng giờ', avatar: 'AR', avatarColor: '#818CF8' }
    ],

    // ========================================
    // NOTIFICATIONS
    // ========================================
    notifications: [
        { id: 'NOTIF-01', title: 'Yêu cầu phê duyệt bảng lương tháng 11', body: 'Bảng lương bộ phận Kỹ thuật đã sẵn sàng để xem xét. Vui lòng phê duyệt trước ngày 25.', type: 'Nhân sự', icon: 'warning', iconBg: '#fce4e4', iconColor: '#c44040', target: 'all', createdAt: '2024-11-20T10:00:00', isRead: false },
        { id: 'NOTIF-02', title: 'Hệ thống đã cập nhật phiên bản v2.4', body: 'Các tính năng mới về quản lý hiệu suất hiện đã khả dụng cho tất cả người dùng.', type: 'Hệ thống', icon: 'check_circle', iconBg: '#e6f4ea', iconColor: '#2d7a3a', target: 'all', createdAt: '2024-11-20T08:00:00', isRead: false },
        { id: 'NOTIF-03', title: 'Thông báo nghỉ lễ Quốc khánh', body: 'Công ty sẽ nghỉ lễ từ ngày 01/09 đến hết ngày 03/09. Chúc toàn thể nhân viên có kỳ nghỉ vui vẻ.', type: 'Chính sách', icon: 'info', iconBg: '#e4e8fc', iconColor: '#4a5ac4', target: 'all', createdAt: '2024-11-19T09:00:00', isRead: true },
        { id: 'NOTIF-04', title: 'Cập nhật chính sách bảo hiểm mới', body: 'Các điều khoản bảo hiểm sức khỏe tự nguyện đã được điều chỉnh tăng mức quyền lợi.', type: 'Chính sách', icon: 'favorite', iconBg: '#fce4e4', iconColor: '#c44040', target: 'all', createdAt: '2024-11-18T14:30:00', isRead: true },
        { id: 'NOTIF-05', title: 'Nhân viên mới gia nhập phòng Kỹ thuật', body: 'Chào mừng Phan Quốc Dũng đã gia nhập đội ngũ. Mọi người hãy hỗ trợ thành viên mới nhé!', type: 'Nhân sự', icon: 'person_add', iconBg: '#e6f4ea', iconColor: '#2d7a3a', target: 'DEPT-01', createdAt: '2024-11-17T10:00:00', isRead: true },
        { id: 'NOTIF-06', title: 'Deadline đánh giá hiệu suất Q4', body: 'Nhắc nhở: Hạn chót nộp đánh giá hiệu suất quý 4 là ngày 30/11/2024.', type: 'Nhân sự', icon: 'assignment', iconBg: '#fff3e0', iconColor: '#e65100', target: 'all', createdAt: '2024-11-16T08:00:00', isRead: false },
        { id: 'NOTIF-07', title: 'Bảo trì hệ thống cuối tuần', body: 'Hệ thống sẽ bảo trì từ 22:00 thứ 7 đến 06:00 chủ nhật. Xin lỗi vì sự bất tiện.', type: 'Hệ thống', icon: 'build', iconBg: '#e4e8fc', iconColor: '#4a5ac4', target: 'all', createdAt: '2024-11-15T16:00:00', isRead: true },
        { id: 'NOTIF-08', title: 'Team building tháng 12', body: 'Hoạt động team building sẽ diễn ra vào ngày 15/12. Đăng ký tham gia trước ngày 01/12.', type: 'Chính sách', icon: 'celebration', iconBg: '#fce4f4', iconColor: '#c2185b', target: 'all', createdAt: '2024-11-14T09:00:00', isRead: true }
    ],

    // ========================================
    // CHART DATA
    // ========================================
    monthlyHR: [
        { month: 'T1', value: 180 }, { month: 'T2', value: 160 }, { month: 'T3', value: 200 },
        { month: 'T4', value: 190 }, { month: 'T5', value: 210 }, { month: 'T6', value: 170 },
        { month: 'T7', value: 150 }, { month: 'T8', value: 140 }, { month: 'T9', value: 130 },
        { month: 'T10', value: 175 }, { month: 'T11', value: 195 }, { month: 'T12', value: 185 }
    ],

    newEmployeesByMonth: [
        { month: 'T6', value: 8 }, { month: 'T7', value: 12 }, { month: 'T8', value: 6 },
        { month: 'T9', value: 15 }, { month: 'T10', value: 10 }, { month: 'T11', value: 18 }
    ],

    salaryHistory: [
        { month: 'T1', net: 75, tax: 25 }, { month: 'T2', net: 70, tax: 22 },
        { month: 'T3', net: 80, tax: 28 }, { month: 'T4', net: 85, tax: 30 },
        { month: 'T5', net: 78, tax: 26 }, { month: 'T6', net: 82, tax: 27 }
    ],

    costBreakdown: [
        { name: 'Lương cơ bản', percentage: 75, color: '#6C3CE0' },
        { name: 'Thưởng', percentage: 15, color: '#0ECDB9' },
        { name: 'Phúc lợi', percentage: 10, color: '#FF6B6B' }
    ],

    deptCostBreakdown: [
        { name: 'Kỹ thuật', percentage: 45, color: '#6C3CE0' },
        { name: 'Kinh doanh', percentage: 30, color: '#0ECDB9' },
        { name: 'Vận hành', percentage: 25, color: '#FF6B6B' }
    ],

    weeklyAttendance: [
        { day: 'T2', value: 85 }, { day: 'T3', value: 78 }, { day: 'T4', value: 90 },
        { day: 'T5', value: 82 }, { day: 'T6', value: 95 }, { day: 'T7', value: 70 }, { day: 'CN', value: 55 }
    ],

    lateRateByDept: [
        { dept: 'Kỹ thuật', rate: 12.5, color: '#FF6B6B' },
        { dept: 'Tiếp thị', rate: 8.2, color: '#FFB830' },
        { dept: 'Nhân sự', rate: 2.1, color: '#0ECDB9' },
        { dept: 'Kinh doanh', rate: 6.7, color: '#FFB830' }
    ],

    monthlyAttendanceRate: [78, 82, 85, 80, 88, 75, 70, 72, 90, 85, 88, 92],

    reportCostHR: [
        { month: 'T1', cost: 65, hr: 45 }, { month: 'T2', cost: 55, hr: 40 },
        { month: 'T3', cost: 75, hr: 55 }, { month: 'T4', cost: 60, hr: 42 },
        { month: 'T5', cost: 80, hr: 60 }, { month: 'T6', cost: 70, hr: 50 }
    ],

    recentActivities: [
        { name: 'Trần Phương Linh', role: 'Senior Developer', avatar: 'TL', avatarColor: '#818CF8', action: 'Cập nhật hồ sơ thuế', time: '14:20 - Hôm nay', status: 'HOÀN THÀNH', statusColor: '#10B981' },
        { name: 'Nguyễn Văn An', role: 'HR Specialist', avatar: 'NA', avatarColor: '#38BDF8', action: 'Duyệt bảng lương tháng 11', time: '10:45 - Hôm nay', status: 'CHỜ DUYỆT', statusColor: '#F59E0B' },
        { name: 'Đặng Thanh Tùng', role: 'DevOps Engineer', avatar: 'DT', avatarColor: '#34D399', action: 'Yêu cầu nghỉ phép', time: 'Hôm qua', status: 'TỪ CHỐI', statusColor: '#EF4444' }
    ],

    reports: [
        { name: 'Báo cáo lương Tháng 11', date: '20/11/2024', format: 'EXCEL', formatColor: '#2d7a3a', creator: 'Nguyễn Thu Hà', avatar: 'NH', avatarColor: '#FB923C', icon: 'description', iconColor: '#6C3CE0' },
        { name: 'Báo cáo chuyên cần Quý 3', date: '15/10/2024', format: 'PDF', formatColor: '#c44040', creator: 'Cao Thị Hương', avatar: 'CH', avatarColor: '#38BDF8', icon: 'picture_as_pdf', iconColor: '#FF6B6B' },
        { name: 'Phân tích biến động nhân sự 2024', date: '10/01/2024', format: 'EXCEL', formatColor: '#2d7a3a', creator: 'Đỗ Minh Tuấn', avatar: 'DT', avatarColor: '#60A5FA', icon: 'analytics', iconColor: '#0ECDB9' }
    ],

    // ========================================
    // SYSTEM / SETTINGS
    // ========================================
    companyInfo: {
        name: 'Công ty Cổ phần Công nghệ HRM',
        address: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
        phone: '028 1234 5678',
        email: 'info@hrm-company.com',
        website: 'https://hrm-company.com',
        taxCode: '0123456789'
    },

    roles: [
        { id: 'ROLE-01', name: 'Admin', description: 'Toàn quyền quản trị hệ thống', permissions: 'Tất cả', userCount: 2, color: '#6C3CE0' },
        { id: 'ROLE-02', name: 'HR Manager', description: 'Quản lý nhân sự, lương bổng, chấm công', permissions: 'Nhân sự, Lương, Chấm công, Báo cáo', userCount: 5, color: '#0ECDB9' },
        { id: 'ROLE-03', name: 'Employee', description: 'Xem thông tin cá nhân và thông báo', permissions: 'Xem hồ sơ, Thông báo', userCount: 163, color: '#FFB830' }
    ],

    // ========================================
    // DASHBOARD STATS (computed)
    // ========================================
    get dashboardStats() {
        const emps = this.employees.filter(e => e.status !== 'Nghỉ việc');
        return {
            totalEmployees: this.employees.length,
            newThisMonth: this.employees.filter(e => e.joinDate >= '2024-10-01').length,
            departments: this.departments.length,
            activeContracts: emps.length,
            totalSalaryFund: this.payroll.reduce((s, p) => s + p.net, 0),
            unreadNotifications: this.notifications.filter(n => !n.isRead).length
        };
    }
};
