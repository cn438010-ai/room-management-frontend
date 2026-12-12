import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, DoorOpen, FileText, Receipt, Users, Settings, Search,
  Bell, Plus, Pencil, Trash2, X, Menu, ChevronDown,
  TrendingUp, Wallet, CalendarDays, CheckCircle2, LogOut,
  Building2, SlidersHorizontal, CreditCard, Wrench, Send, QrCode, Home, Lock, User, RotateCcw, Check
} from 'lucide-react';

const initialRooms = [
  { id: 1, room_number: 'P101', room_name: 'Phòng Standard 101', floor: 1, area: 25, price: 3000000, max_occupancy: 2, status: 'Đang thuê', description: 'Có cửa sổ, điều hòa', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400' },
  { id: 2, room_number: 'P102', room_name: 'Phòng Deluxe 102', floor: 1, area: 32, price: 4200000, max_occupancy: 3, status: 'Còn trống', description: 'Ban công, nội thất đầy đủ', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400' },
  { id: 3, room_number: 'P201', room_name: 'Phòng Standard 201', floor: 2, area: 24, price: 2900000, max_occupancy: 2, status: 'Đang thuê', description: 'Yên tĩnh, có cửa sổ', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400' },
  { id: 4, room_number: 'P202', room_name: 'Phòng Studio 202', floor: 2, area: 38, price: 5000000, max_occupancy: 3, status: 'Bảo trì', description: 'Đang sửa nhà vệ sinh', image: '' },
  { id: 5, room_number: 'P301', room_name: 'Phòng Deluxe 301', floor: 3, area: 35, price: 4500000, max_occupancy: 2, status: 'Còn trống', description: 'View thoáng', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400' },
  { id: 6, room_number: 'P302', room_name: 'Phòng Standard 302', floor: 3, area: 26, price: 3200000, max_occupancy: 2, status: 'Đang thuê', description: 'Đầy đủ tiện nghi', image: '' }
];
const initialUsers = [
  { id: 1, username: 'nguyenvana', full_name: 'Nguyễn Văn An', email: 'an.nguyen@email.com', phone_number: '0901234567', role: 'Người thuê', status: 'Hoạt động' },
  { id: 2, username: 'tranthib', full_name: 'Trần Thị Bình', email: 'binh.tran@email.com', phone_number: '0912345678', role: 'Người thuê', status: 'Hoạt động' },
  { id: 3, username: 'admin', full_name: 'Quản trị viên', email: 'admin@roomly.vn', phone_number: '0987654321', role: 'Admin', status: 'Hoạt động' }
];
const initialContracts = [
  { id: 1, user_id: 1, room_id: 1, tenant: 'Nguyễn Văn An', room: 'P101', start_date: '2026-01-01', end_date: '2026-12-31', deposit: 3000000, status: 'Đang hiệu lực' },
  { id: 2, user_id: 2, room_id: 3, tenant: 'Trần Thị Bình', room: 'P201', start_date: '2026-03-01', end_date: '2027-02-28', deposit: 2900000, status: 'Đang hiệu lực' },
  { id: 3, user_id: 1, room_id: 6, tenant: 'Nguyễn Văn An', room: 'P302', start_date: '2025-05-01', end_date: '2026-04-30', deposit: 3200000, status: 'Đã kết thúc' }
];
const initialInvoices = [
  { id: 1, contract_id: 1, room: 'P101', tenant: 'Nguyễn Văn An', month: 11, year: 2026, room_price: 3000000, electricity_cost: 480000, water_cost: 120000, other_fees: 100000, total_amount: 3700000, status: 'Chưa thanh toán' },
  { id: 2, contract_id: 2, room: 'P201', tenant: 'Trần Thị Bình', month: 11, year: 2026, room_price: 2900000, electricity_cost: 520000, water_cost: 150000, other_fees: 0, total_amount: 3570000, status: 'Chưa thanh toán' },
  { id: 3, contract_id: 1, room: 'P101', tenant: 'Nguyễn Văn An', month: 10, year: 2026, room_price: 3000000, electricity_cost: 450000, water_cost: 120000, other_fees: 100000, total_amount: 3670000, status: 'Đã thanh toán' }
];
const initialIssues = [
  { id: 1, room: 'P101', tenant: 'Nguyễn Văn An', title: 'Đèn hành lang tầng 1 nhấp nháy', date: '10/11/2026', status: 'Đã xử lý' },
  { id: 2, room: 'P201', tenant: 'Trần Thị Bình', title: 'Vòi nước bồn rửa mặt bị rò rỉ', date: '21/11/2026', status: 'Đang chờ' }
];

const money = n => new Intl.NumberFormat('vi-VN').format(Number(n || 0)) + ' đ';
const date = s => s ? new Date(s + 'T00:00:00').toLocaleDateString('vi-VN') : '—';

// Hook tự động lưu & đồng bộ dữ liệu qua localStorage
function useStickyState(defaultValue, key) {
  const [value, setValue] = useState(() => {
    try {
      const stickyValue = window.localStorage.getItem(key);
      return stickyValue !== null ? JSON.parse(stickyValue) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('Dashboard');
  const [rooms, setRooms] = useStickyState(initialRooms, 'roomly_rooms');
  const [users, setUsers] = useStickyState(initialUsers, 'roomly_users');
  const [contracts, setContracts] = useStickyState(initialContracts, 'roomly_contracts');
  const [invoices, setInvoices] = useStickyState(initialInvoices, 'roomly_invoices');
  const [issues, setIssues] = useStickyState(initialIssues, 'roomly_issues');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState('');

  const notify = message => { setToast(message); setTimeout(() => setToast(''), 2800); };
  const nav = [
    { label: 'Tổng quan', icon: LayoutDashboard, page: 'Dashboard' },
    { label: 'Phòng', icon: DoorOpen, page: 'Rooms' },
    { label: 'Hợp đồng', icon: FileText, page: 'Contracts' },
    { label: 'Hóa đơn', icon: Receipt, page: 'Invoices' },
    { label: 'Báo cáo sự cố', icon: Wrench, page: 'Issues' },
    { label: 'Người dùng', icon: Users, page: 'Users' }
  ];
  const occupied = rooms.filter(r => r.status === 'Đang thuê').length;
  const available = rooms.filter(r => r.status === 'Còn trống').length;
  const revenue = invoices.filter(i => i.status === 'Đã thanh toán').reduce((s, i) => s + i.total_amount, 0);
  const filtered = arr => arr.filter(x => Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase()));

  function openCreate(type) { setEditing(null); setModal(type); }
  function openEdit(type, item) { setEditing(item); setModal(type); }
  function save(type, data) {
    const setter = { room: setRooms, user: setUsers, contract: setContracts, invoice: setInvoices }[type];
    const current = { room: rooms, user: users, contract: contracts, invoice: invoices }[type];
    if (editing) setter(current.map(x => x.id === editing.id ? { ...data, id: editing.id } : x));
    else setter([...current, { ...data, id: Math.max(0, ...current.map(x => x.id)) + 1 }]);
    setModal(null); setEditing(null); notify(editing ? 'Đã cập nhật dữ liệu.' : 'Đã thêm dữ liệu mới.');
  }
  function remove(type, id) {
    const setter = { room: setRooms, user: setUsers, contract: setContracts, invoice: setInvoices, issue: setIssues }[type];
    const current = { room: rooms, user: users, contract: contracts, invoice: invoices, issue: issues }[type];
    if (window.confirm('Bạn có chắc chắn muốn xóa mục này?')) { setter(current.filter(x => x.id !== id)); notify('Đã xóa dữ liệu.'); }
  }

  function addIssue(newIssue) {
    setIssues([{ ...newIssue, id: Math.max(0, ...issues.map(i => i.id)) + 1 }, ...issues]);
    notify('Đã gửi báo cáo sự cố tới Ban quản lý.');
  }
  function updateIssueStatus(id, status) {
    setIssues(issues.map(i => i.id === id ? { ...i, status } : i));
    notify(`Đã chuyển trạng thái sự cố sang "${status}".`);
  }
  function updateInvoiceStatus(id, status) {
    setInvoices(invoices.map(i => i.id === id ? { ...i, status } : i));
    notify(status === 'Chờ xác nhận'
      ? 'Đã gửi xác nhận chuyển khoản! Chờ Ban quản lý duyệt.'
      : `Đã cập nhật hóa đơn sang "${status}".`);
  }
  function resetDemoData() {
    if (window.confirm('Khôi phục toàn bộ dữ liệu mẫu ban đầu?')) {
      setRooms(initialRooms);
      setUsers(initialUsers);
      setContracts(initialContracts);
      setInvoices(initialInvoices);
      setIssues(initialIssues);
      notify('Đã khôi phục dữ liệu mẫu mặc định.');
    }
  }

  if (!user) {
    return <Login onLogin={(loggedInUser) => setUser(loggedInUser)} users={users} />;
  }

  if (user.role === 'Người thuê') {
    return (
      <TenantPortal
        user={user}
        onLogout={() => setUser(null)}
        invoices={invoices}
        contracts={contracts}
        rooms={rooms}
        issues={issues}
        onAddIssue={addIssue}
        onPayInvoice={(id) => updateInvoiceStatus(id, 'Chờ xác nhận')}
        toast={toast}
        notify={notify}
      />
    );
  }

  const pageTitle = {
    Dashboard: 'Tổng quan',
    Rooms: 'Quản lý phòng',
    Contracts: 'Hợp đồng',
    Invoices: 'Hóa đơn',
    Issues: 'Báo cáo sự cố',
    Users: 'Người dùng'
  }[page];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'show' : ''}`}>
      <div className="brand"><div className="brand-mark"><Building2 size={21}/></div><div><b>roomly</b><small>PROPERTY MANAGER</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X/></button></div>
      <div className="workspace"><div className="workspace-icon">R</div><div><b>Tòa nhà Roomly</b><small>Gói quản lý cơ bản</small></div><ChevronDown size={15}/></div>
      <div className="nav-caption">MENU CHÍNH</div>
      <nav>{nav.map(item => <button key={item.page} className={`nav-item ${page === item.page ? 'active' : ''}`} onClick={() => {setPage(item.page);setQuery('');setMobileOpen(false);}}><item.icon size={18}/><span>{item.label}</span>{page === item.page && <span className="active-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon">✦</div><b>Cần hỗ trợ?</b><p>Xem hướng dẫn sử dụng hệ thống quản lý.</p><button onClick={() => notify('Chức năng hỗ trợ sẽ được bổ sung.')}>Trung tâm trợ giúp <span>→</span></button></div>
        <button className="nav-item" onClick={resetDemoData}><RotateCcw size={18}/><span>Reset dữ liệu mẫu</span></button>
        <div className="profile" style={{ cursor: 'pointer' }} onClick={() => setUser(null)} title="Đăng xuất">
          <div className="avatar">AD</div>
          <div><b>{user.full_name}</b><small>Quản trị viên</small></div>
          <LogOut size={17}/>
        </div>
      </div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={() => setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar">
        <button className="hamburger" onClick={() => setMobileOpen(true)}><Menu/></button>
        <div className="breadcrumb">Workspace <span>/</span> <b>{pageTitle}</b></div>
        <div className="top-actions">
          <div className="top-date"><CalendarDays size={15}/> Chủ nhật, 22/11/2026</div>
          <button className="icon-btn" onClick={() => notify(`Có ${invoices.filter(i => i.status === 'Chờ xác nhận').length} hóa đơn chờ duyệt.`)}><Bell size={18}/><i/></button>
          <div className="top-avatar" style={{ cursor: 'pointer' }} onClick={() => setUser(null)} title="Đăng xuất">AD</div>
        </div>
      </header>
      <section className="content">
        {page === 'Dashboard' && <Dashboard rooms={rooms} contracts={contracts} invoices={invoices} occupied={occupied} available={available} revenue={revenue} setPage={setPage}/>}
        {page === 'Rooms' && <Rooms rooms={filtered(rooms)} allRooms={rooms} onAdd={() => openCreate('room')} onEdit={r => openEdit('room',r)} onDelete={id => remove('room',id)} query={query} setQuery={setQuery}/>}
        {page === 'Contracts' && <Contracts contracts={filtered(contracts)} users={users} rooms={rooms} onAdd={() => openCreate('contract')} onEdit={r => openEdit('contract',r)} onDelete={id => remove('contract',id)} query={query} setQuery={setQuery}/>}
        {page === 'Invoices' && <Invoices invoices={filtered(invoices)} onAdd={() => openCreate('invoice')} onEdit={r => openEdit('invoice',r)} onDelete={id => remove('invoice',id)} onApprove={id => updateInvoiceStatus(id, 'Đã thanh toán')} query={query} setQuery={setQuery}/>}
        {page === 'Issues' && <IssuesPage issues={filtered(issues)} allIssues={issues} onStatusChange={updateIssueStatus} onDelete={id => remove('issue', id)} query={query} setQuery={setQuery}/>}
        {page === 'Users' && <UsersPage users={filtered(users)} onAdd={() => openCreate('user')} onEdit={r => openEdit('user',r)} onDelete={id => remove('user',id)} query={query} setQuery={setQuery}/>}
      </section>
    </main>
    {modal && <Modal type={modal} editing={editing} users={users} rooms={rooms} contracts={contracts} onClose={() => setModal(null)} onSave={data => save(modal,data)}/>}
    {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
  </div>;
}

// ----------------- COMPONENT: POPUP MÃ QR THANH TOÁN (VIETQR ĐỘNG) -----------------
function PaymentModal({ invoice, onClose, onConfirmPaid }) {
  if (!invoice) return null;

  const BANK_ID = 'MB'; // Ngân hàng Quân đội MB Bank
  const ACCOUNT_NO = '0987654321';
  const ACCOUNT_NAME = 'CHU TRO ROOMLY';
  const transferContent = `${invoice.room} THANH TOAN T${invoice.month}${invoice.year}`;

  const qrUrl = `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact2.png?amount=${invoice.total_amount}&addInfo=${encodeURIComponent(
    transferContent
  )}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;

  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth: '420px' }}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">VIETQR PAYMENT</span>
            <h2>Thanh toán tháng {invoice.month}/{invoice.year}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}><X size={19} /></button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 14px' }}>
            Mở ứng dụng ngân hàng và quét mã QR bên dưới để thanh toán tự động
          </p>

          <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'inline-block', marginBottom: '16px' }}>
            <img
              src={qrUrl}
              alt="Mã QR thanh toán VietQR"
              style={{ width: '210px', height: '210px', borderRadius: '10px', display: 'block' }}
            />
          </div>

          <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'left', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Phòng thanh toán:</span>
              <b>{invoice.room} ({invoice.tenant})</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Số tiền cần chuyển:</span>
              <b style={{ color: '#4f46e5', fontSize: '15px' }}>{money(invoice.total_amount)}</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Nội dung CK:</span>
              <b>{transferContent}</b>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-light" onClick={onClose}>Đóng</button>
          <button
            type="button"
            className="btn btn-primary"
            style={{ background: '#16a34a' }}
            onClick={() => {
              onConfirmPaid(invoice.id);
              onClose();
            }}
          >
            <CheckCircle2 size={17} /> Tôi đã chuyển khoản xong
          </button>
        </div>
      </div>
    </div>
  );
}

// ----------------- COMPONENT: MÀN HÌNH ĐĂNG NHẬP -----------------
function Login({ onLogin, users }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const found = users.find(u => u.username === username);
    if (found) {
      onLogin(found);
    } else {
      setError('Tên đăng nhập không tồn tại! (Thử: admin, nguyenvana, tranthib)');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '420px', background: 'white', padding: '36px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ width: '56px', height: '56px', background: '#4f46e5', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', margin: '0 auto 16px' }}>
            <Building2 size={28} />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>Roomly Property</h1>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '6px' }}>Đăng nhập hệ thống quản lý phòng trọ</p>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Tên đăng nhập (Username)</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', color: '#94a3b8' }} />
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Nhập username..."
                style={{ width: '100%', padding: '10px 14px 10px 40px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Mật khẩu</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', color: '#94a3b8' }} />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu..."
                style={{ width: '100%', padding: '10px 14px 10px 40px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            style={{ width: '100%', background: '#4f46e5', color: 'white', padding: '12px', borderRadius: '10px', fontWeight: 600, fontSize: '15px', border: 'none', cursor: 'pointer', marginTop: '8px' }}
          >
            Đăng nhập
          </button>
        </form>

        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 8px' }}>Tài khoản demo sẵn có để test:</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => setUsername('admin')} style={{ fontSize: '11px', background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer' }}>Admin: admin</button>
            <button type="button" onClick={() => setUsername('nguyenvana')} style={{ fontSize: '11px', background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer' }}>Thuê phòng: nguyenvana</button>
            <button type="button" onClick={() => setUsername('tranthib')} style={{ fontSize: '11px', background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer' }}>Thuê phòng: tranthib</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------- COMPONENT: CỔNG THÔNG TIN NGƯỜI THUÊ -----------------
function TenantPortal({ user, onLogout, invoices, contracts, rooms, issues, onAddIssue, onPayInvoice, toast, notify }) {
  const [tenantPage, setTenantPage] = useState('Overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [payingInvoice, setPayingInvoice] = useState(null);
  const [issueText, setIssueText] = useState('');

  const myContracts = contracts.filter(c => c.tenant === user.full_name);
  const activeContract = myContracts.find(c => c.status === 'Đang hiệu lực') || myContracts[0] || contracts[0];
  const myRoom = rooms.find(r => r.room_number === activeContract?.room) || rooms[0];
  const myInvoices = invoices.filter(i => i.tenant === user.full_name);
  const myIssues = issues.filter(i => i.tenant === user.full_name);

  const latestInvoice = myInvoices.find(i => i.status !== 'Đã thanh toán') || myInvoices[0] || {
    id: 1,
    month: 11,
    year: 2026,
    room: activeContract?.room || 'P101',
    tenant: user.full_name,
    room_price: myRoom?.price || 3000000,
    electricity_cost: 450000,
    water_cost: 120000,
    other_fees: 100000,
    total_amount: 3670000,
    status: 'Chưa thanh toán'
  };
  const isPaid = latestInvoice.status === 'Đã thanh toán';
  const isPending = latestInvoice.status === 'Chờ xác nhận';
  const unpaidCount = myInvoices.filter(i => i.status === 'Chưa thanh toán').length;
  const initials = user.full_name.split(' ').slice(-1)[0][0];

  const tenantNav = [
    { label: 'Tổng quan', icon: LayoutDashboard, page: 'Overview' },
    { label: 'Phòng & Hợp đồng', icon: DoorOpen, page: 'RoomContract' },
    { label: 'Hóa đơn của tôi', icon: Receipt, page: 'MyInvoices' },
    { label: 'Báo cáo sự cố', icon: Wrench, page: 'MyIssues' }
  ];

  const pageTitle = {
    Overview: 'Tổng quan người thuê',
    RoomContract: 'Phòng & Hợp đồng',
    MyInvoices: 'Hóa đơn của tôi',
    MyIssues: 'Báo cáo sự cố'
  }[tenantPage];

  const handleSendIssue = (e) => {
    e.preventDefault();
    if (!issueText.trim()) return;
    onAddIssue({
      room: activeContract?.room || 'P101',
      tenant: user.full_name,
      title: issueText.trim(),
      date: new Date().toLocaleDateString('vi-VN'),
      status: 'Đang chờ'
    });
    setIssueText('');
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'show' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Building2 size={21} /></div>
          <div><b>roomly</b><small>TENANT PORTAL</small></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}><X /></button>
        </div>

        <div className="workspace">
          <div className="workspace-icon">{activeContract?.room?.replace('P', '') || 'P'}</div>
          <div>
            <b>Phòng {activeContract?.room || 'P101'}</b>
            <small>Tòa nhà Roomly</small>
          </div>
          <ChevronDown size={15} />
        </div>

        <div className="nav-caption">MENU NGƯỜI THUÊ</div>
        <nav>
          {tenantNav.map(item => (
            <button
              key={item.page}
              className={`nav-item ${tenantPage === item.page ? 'active' : ''}`}
              onClick={() => { setTenantPage(item.page); setMobileOpen(false); }}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              {tenantPage === item.page && <span className="active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <b>Hỗ trợ cư dân</b>
            <p>Gửi yêu cầu sửa chữa hoặc liên hệ quản lý tòa nhà.</p>
            <button onClick={() => setTenantPage('MyIssues')}>Báo cáo sự cố <span>→</span></button>
          </div>
          <button className="nav-item" onClick={() => notify('Tài khoản người thuê đang hoạt động bình thường.')}>
            <Settings size={18} /><span>Thông tin tài khoản</span>
          </button>
          <div className="profile" style={{ cursor: 'pointer' }} onClick={onLogout} title="Đăng xuất">
            <div className="avatar">{initials}</div>
            <div><b>{user.full_name}</b><small>Người thuê · {activeContract?.room || 'P101'}</small></div>
            <LogOut size={17} />
          </div>
        </div>
      </aside>

      {mobileOpen && <div className="scrim" onClick={() => setMobileOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="hamburger" onClick={() => setMobileOpen(true)}><Menu /></button>
          <div className="breadcrumb">Tenant Portal <span>/</span> <b>{pageTitle}</b></div>
          <div className="top-actions">
            <div className="top-date"><CalendarDays size={15} /> Chủ nhật, 22/11/2026</div>
            <button className="icon-btn" onClick={() => notify(`Bạn có ${unpaidCount} hóa đơn chưa thanh toán.`)}><Bell size={18} /><i /></button>
            <div className="top-avatar" style={{ cursor: 'pointer' }} onClick={onLogout} title="Đăng xuất">{initials}</div>
          </div>
        </header>

        <section className="content">
          {/* TAB 1: TỔNG QUAN NGƯỜI THUÊ */}
          {tenantPage === 'Overview' && (
            <>
              <PageHeading
                eyebrow="TENANT OVERVIEW"
                title="Tổng quan"
                description="Theo dõi thông tin phòng ở, hóa đơn hàng tháng và các yêu cầu hỗ trợ của bạn."
                action={
                  !isPaid && !isPending ? (
                    <button className="btn btn-primary" onClick={() => setPayingInvoice(latestInvoice)}>
                      <CreditCard size={17} /> Thanh toán hóa đơn
                    </button>
                  ) : (
                    <button className="btn btn-light" onClick={() => setTenantPage('MyInvoices')}>
                      <Receipt size={17} /> Lịch sử hóa đơn
                    </button>
                  )
                }
              />

              <div className="welcome-banner">
                <div>
                  <span className="welcome-label">CHỦ NHẬT, 22 THÁNG 11, 2026</span>
                  <h2>Xin chào, {user.full_name}! <span>✦</span></h2>
                  <p>Bạn đang thuê {myRoom?.room_name || activeContract?.room} tại Tòa nhà Roomly.</p>
                </div>
                <div className="banner-art">
                  <div className="art-building"><div /><div /><div /><div /><div /><div /></div>
                  <div className="art-sun" />
                </div>
              </div>

              <div className="section-title">
                <div><h3>Thông tin nhanh</h3><p>Tình trạng thuê phòng & thanh toán hiện tại</p></div>
                <span className="period-pill">Phòng {activeContract?.room || 'P101'}</span>
              </div>

              <div className="stats-grid">
                <Stat label="Phòng đang ở" value={activeContract?.room || 'P101'} sub={myRoom?.room_name || 'Phòng tiêu chuẩn'} icon={DoorOpen} tone="blue" trend={`Tầng ${myRoom?.floor || 1}`} />
                <Stat label="Giá thuê hàng tháng" value={money(myRoom?.price || 3000000)} sub={`Diện tích ${myRoom?.area || 25} m²`} icon={Home} tone="purple" trend="Cố định" />
                <Stat label="Hóa đơn gần nhất" value={money(latestInvoice.total_amount)} sub={`Kỳ tháng ${latestInvoice.month}/${latestInvoice.year}`} icon={Wallet} tone="orange" trend={latestInvoice.status} />
                <Stat label="Yêu cầu sự cố" value={myIssues.length} sub={`${myIssues.filter(i => i.status === 'Đã xử lý').length} đã xử lý`} icon={Wrench} tone="green" trend="Hỗ trợ" />
              </div>

              <div className="dashboard-grid">
                {/* Chi tiết hóa đơn tháng gần nhất */}
                <div className="panel">
                  <div className="panel-head">
                    <div>
                      <h3>Hóa đơn tháng {latestInvoice.month}/{latestInvoice.year}</h3>
                      <p>Chi tiết các khoản phí trong kỳ</p>
                    </div>
                    <Status value={latestInvoice.status} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', marginTop: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                      <span>1. Tiền thuê phòng</span>
                      <b>{money(latestInvoice.room_price)}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                      <span>2. Tiền điện</span>
                      <b>{money(latestInvoice.electricity_cost)}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                      <span>3. Tiền nước</span>
                      <b>{money(latestInvoice.water_cost)}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                      <span>4. Phí dịch vụ / Khác</span>
                      <b>{money(latestInvoice.other_fees)}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed #cbd5e1', paddingTop: '12px', fontSize: '16px', fontWeight: 700 }}>
                      <span>Tổng cộng</span>
                      <span style={{ color: '#4f46e5' }}>{money(latestInvoice.total_amount)}</span>
                    </div>

                    {!isPaid && !isPending && (
                      <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }} onClick={() => setPayingInvoice(latestInvoice)}>
                        <QrCode size={17} /> Thanh toán chuyển khoản (VietQR)
                      </button>
                    )}

                    {isPending && (
                      <div style={{ padding: '12px', background: '#fffbeb', borderRadius: '10px', border: '1px solid #fde68a', textAlign: 'center', fontSize: '13px', color: '#b45309', fontWeight: 600 }}>
                        ⏳ Bạn đã xác nhận chuyển khoản. Đang chờ Ban quản lý duyệt.
                      </div>
                    )}
                  </div>
                </div>

                {/* Báo cáo sự cố nhanh */}
                <div className="panel">
                  <div className="panel-head">
                    <div>
                      <h3>Báo cáo sự cố gần đây</h3>
                      <p>Gửi yêu cầu sửa chữa trực tiếp tới quản lý</p>
                    </div>
                    <button className="text-button" onClick={() => setTenantPage('MyIssues')}>Xem tất cả →</button>
                  </div>

                  <form onSubmit={handleSendIssue} style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                    <input
                      type="text"
                      value={issueText}
                      onChange={e => setIssueText(e.target.value)}
                      placeholder="Mô tả sự cố (VD: Hỏng bóng đèn, rò nước...)"
                      style={{ flex: 1, padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' }}
                    />
                    <button type="submit" className="btn btn-primary"><Send size={15} /> Gửi</button>
                  </form>

                  <div className="recent-list">
                    {myIssues.slice(0, 3).map(item => (
                      <div className="recent-row" key={item.id}>
                        <div className="recent-avatar"><Wrench size={15} /></div>
                        <div className="recent-info">
                          <b>{item.title}</b>
                          <small>Phòng {item.room} · {item.date}</small>
                        </div>
                        <Status value={item.status} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: PHÒNG & HỢP ĐỒNG */}
          {tenantPage === 'RoomContract' && (
            <>
              <PageHeading
                eyebrow="MY LEASE"
                title="Phòng & Hợp đồng"
                description="Thông tin chi tiết căn phòng bạn đang thuê và lịch sử hợp đồng cá nhân."
              />

              <div className="mini-stats">
                <div><span>Mã phòng</span><b>{myRoom?.room_number || 'P101'}</b></div>
                <div><span>Tầng / Diện tích</span><b>Tầng {myRoom?.floor || 1} · {myRoom?.area || 25} m²</b></div>
                <div><span>Giá thuê</span><b>{money(myRoom?.price || 3000000)}</b></div>
                <div><span>Tiền đặt cọc</span><b>{money(activeContract?.deposit || 3000000)}</b></div>
              </div>

              {myRoom?.image && (
                <div className="panel" style={{ marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <img src={myRoom.image} alt={myRoom.room_name} style={{ width: '240px', height: '150px', objectFit: 'cover', borderRadius: '12px' }} />
                  <div>
                    <span className="eyebrow">THÔNG TIN PHÒNG HIỆN TẠI</span>
                    <h3 style={{ margin: '4px 0 8px' }}>{myRoom.room_number} - {myRoom.room_name}</h3>
                    <p style={{ color: '#64748b', margin: '0 0 10px' }}>Tiện ích: {myRoom.description || 'Đầy đủ tiện nghi cơ bản'} · Sức chứa tối đa {myRoom.max_occupancy} người.</p>
                    <Status value={myRoom.status} />
                  </div>
                </div>
              )}

              <div className="panel table-panel">
                <div className="panel-head">
                  <div><h3>Hợp đồng thuê của bạn</h3><p>{myContracts.length} hợp đồng được ghi nhận</p></div>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>MÃ HĐ</th>
                        <th>PHÒNG</th>
                        <th>NGÀY BẮT ĐẦU</th>
                        <th>NGÀY KẾT THÚC</th>
                        <th>TIỀN ĐẶT CỌC</th>
                        <th>TRẠNG THÁI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myContracts.map(c => (
                        <tr key={c.id}>
                          <td className="muted">#HD-{String(c.id).padStart(4, '0')}</td>
                          <td><span className="room-code">{c.room}</span></td>
                          <td>{date(c.start_date)}</td>
                          <td>{date(c.end_date)}</td>
                          <td className="amount">{money(c.deposit)}</td>
                          <td><Status value={c.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAB 3: HÓA ĐƠN CỦA TÔI */}
          {tenantPage === 'MyInvoices' && (
            <>
              <PageHeading
                eyebrow="MY BILLING"
                title="Hóa đơn của tôi"
                description="Xem chi tiết từng khoản điện, nước, tiền phòng và thanh toán hàng tháng."
                action={
                  !isPaid && !isPending && (
                    <button className="btn btn-primary" onClick={() => setPayingInvoice(latestInvoice)}>
                      <QrCode size={17} /> Thanh toán QR kỳ mới nhất
                    </button>
                  )
                }
              />

              <div className="panel table-panel">
                <div className="panel-head">
                  <div><h3>Chi tiết hóa đơn các kỳ</h3><p>{myInvoices.length} hóa đơn cá nhân</p></div>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>MÃ HÓA ĐƠN</th>
                        <th>KỲ THANH TOÁN</th>
                        <th>TIỀN PHÒNG</th>
                        <th>TIỀN ĐIỆN</th>
                        <th>TIỀN NƯỚC</th>
                        <th>PHÍ KHÁC</th>
                        <th>TỔNG CỘNG</th>
                        <th>TRẠNG THÁI</th>
                        <th>THANH TOÁN</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myInvoices.map(i => (
                        <tr key={i.id}>
                          <td className="muted">#INV-{String(i.id).padStart(4, '0')}</td>
                          <td><b>Tháng {i.month}/{i.year}</b> <small className="sub-cell">Phòng {i.room}</small></td>
                          <td>{money(i.room_price)}</td>
                          <td>{money(i.electricity_cost)}</td>
                          <td>{money(i.water_cost)}</td>
                          <td>{money(i.other_fees)}</td>
                          <td className="amount">{money(i.total_amount)}</td>
                          <td><Status value={i.status} /></td>
                          <td>
                            {i.status === 'Chưa thanh toán' ? (
                              <button
                                className="btn btn-primary"
                                style={{ padding: '6px 12px', fontSize: '12px' }}
                                onClick={() => setPayingInvoice(i)}
                              >
                                <QrCode size={14} /> Quét QR
                              </button>
                            ) : (
                              <span style={{ fontSize: '12px', color: '#94a3b8' }}>—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {myInvoices.length === 0 && <Empty />}
                </div>
              </div>
            </>
          )}

          {/* TAB 4: BÁO CÁO SỰ CỐ */}
          {tenantPage === 'MyIssues' && (
            <>
              <PageHeading
                eyebrow="SUPPORT & MAINTENANCE"
                title="Báo cáo sự cố"
                description="Gửi yêu cầu sửa chữa thiết bị trong phòng và theo dõi tiến độ xử lý."
              />

              <div className="panel" style={{ marginBottom: '20px' }}>
                <div className="panel-head">
                  <div><h3>Gửi yêu cầu hỗ trợ mới</h3><p>Yêu cầu sẽ được gửi trực tiếp đến bộ phận quản lý tòa nhà</p></div>
                </div>
                <form onSubmit={handleSendIssue} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={issueText}
                    onChange={e => setIssueText(e.target.value)}
                    placeholder="Nhập chi tiết sự cố cần khắc phục (VD: Điều hòa không mát, hỏng khóa cửa...)"
                    style={{ flex: 1, minWidth: '240px', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' }}
                    required
                  />
                  <button type="submit" className="btn btn-primary"><Send size={16} /> Gửi báo cáo</button>
                </form>
              </div>

              <div className="panel table-panel">
                <div className="panel-head">
                  <div><h3>Lịch sử yêu cầu của bạn</h3><p>{myIssues.length} yêu cầu đã gửi</p></div>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>MÃ</th>
                        <th>PHÒNG</th>
                        <th>NỘI DUNG SỰ CỐ</th>
                        <th>NGÀY GỬI</th>
                        <th>TRẠNG THÁI XỬ LÝ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myIssues.map(item => (
                        <tr key={item.id}>
                          <td className="muted">#SC-{String(item.id).padStart(3, '0')}</td>
                          <td><span className="room-code">{item.room}</span></td>
                          <td><b>{item.title}</b></td>
                          <td>{item.date}</td>
                          <td><Status value={item.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {myIssues.length === 0 && <Empty />}
                </div>
              </div>
            </>
          )}
        </section>
      </main>

      {payingInvoice && (
        <PaymentModal
          invoice={payingInvoice}
          onClose={() => setPayingInvoice(null)}
          onConfirmPaid={onPayInvoice}
        />
      )}

      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}

// ----------------- CÁC COMPONENT QUẢN TRỊ ADMIN -----------------
function PageHeading({eyebrow,title,description,action,children}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div><div className="heading-actions">{children}{action}</div></div>;
}
function Stat({label,value,sub,icon:Icon,tone,trend}) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-foot"><span className="trend"><TrendingUp size={13}/>{trend}</span><span>{sub}</span></div></div>;
}
function Dashboard({rooms,contracts,invoices,occupied,available,revenue,setPage}) {
  const paid = invoices.filter(i => i.status === 'Đã thanh toán').length;
  return <>
    <PageHeading eyebrow="OVERVIEW" title="Tổng quan" description="Theo dõi tình hình hoạt động và các chỉ số của tòa nhà." action={<button className="btn btn-primary" onClick={() => setPage('Rooms')}><Plus size={17}/> Quản lý phòng</button>}/>
    <div className="welcome-banner"><div><span className="welcome-label">CHỦ NHẬT, 22 THÁNG 11, 2026</span><h2>Chào buổi chiều, Admin! <span>✦</span></h2><p>Dưới đây là tình hình hoạt động của tòa nhà hôm nay.</p></div><div className="banner-art"><div className="art-building"><div/><div/><div/><div/><div/><div/></div><div className="art-sun"/></div></div>
    <div className="section-title"><div><h3>Chỉ số hoạt động</h3><p>Tổng quan dữ liệu hiện tại</p></div><span className="period-pill">Tháng 11, 2026 <ChevronDown size={14}/></span></div>
    <div className="stats-grid">
      <Stat label="Tổng số phòng" value={rooms.length} sub="Phòng trong hệ thống" icon={Building2} tone="blue" trend="Tổng quan"/>
      <Stat label="Phòng đang thuê" value={occupied} sub={`${rooms.length ? Math.round(occupied/rooms.length*100) : 0}% tổng số phòng`} icon={DoorOpen} tone="purple" trend="Đang sử dụng"/>
      <Stat label="Phòng còn trống" value={available} sub="Sẵn sàng cho thuê" icon={CheckCircle2} tone="green" trend="Có thể thuê"/>
      <Stat label="Doanh thu đã thu" value={money(revenue)} sub={`${paid}/${invoices.length} hóa đơn đã thu`} icon={Wallet} tone="orange" trend="Đã thanh toán"/>
    </div>
    <div className="dashboard-grid"><div className="panel"><div className="panel-head"><div><h3>Tình trạng phòng</h3><p>Phân bổ trạng thái phòng hiện tại</p></div><button className="text-button" onClick={() => setPage('Rooms')}>Xem tất cả →</button></div><div className="occupancy"><div className="donut" style={{'--progress':`${rooms.length ? occupied/rooms.length*100 : 0}%`}}><div><b>{rooms.length ? Math.round(occupied/rooms.length*100) : 0}%</b><small>Lấp đầy</small></div></div><div className="legend"><div><i className="dot purple-dot"/><span>Đang thuê</span><b>{occupied}</b></div><div><i className="dot green-dot"/><span>Còn trống</span><b>{available}</b></div><div><i className="dot orange-dot"/><span>Bảo trì</span><b>{rooms.filter(r=>r.status==='Bảo trì').length}</b></div></div></div></div>
    <div className="panel"><div className="panel-head"><div><h3>Hợp đồng gần đây</h3><p>Các hợp đồng mới nhất</p></div><button className="text-button" onClick={() => setPage('Contracts')}>Xem tất cả →</button></div><div className="recent-list">{contracts.slice(0,4).map(c=><div className="recent-row" key={c.id}><div className="recent-avatar">{c.tenant.split(' ').slice(-1)[0][0]}</div><div className="recent-info"><b>{c.tenant}</b><small>Phòng {c.room} · {date(c.start_date)}</small></div><Status value={c.status}/></div>)}</div></div></div>
    <div className="panel table-panel"><div className="panel-head"><div><h3>Hóa đơn gần đây</h3><p>Theo dõi các khoản thu mới nhất</p></div><button className="text-button" onClick={() => setPage('Invoices')}>Xem tất cả →</button></div><InvoiceTable invoices={invoices.slice(0,4)} compact/></div>
  </>;
}
function Toolbar({query,setQuery,placeholder,button,onAdd}) {
  return <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={placeholder}/><kbd>⌘ K</kbd></div><button className="filter-btn" onClick={() => setQuery('')}><SlidersHorizontal size={16}/> Xóa lọc</button>{button && <button className="btn btn-primary" onClick={onAdd}><Plus size={17}/>{button}</button>}</div>;
}
function Status({value}) {
  const cls = value?.includes('Đã thanh toán') || value?.includes('Còn trống') || value?.includes('Hoạt động') || value?.includes('Đã xử lý') || value?.includes('Đang hiệu lực') ? 'success' : value?.includes('Đang') || value?.includes('Chưa') || value?.includes('Chờ') ? 'warning' : value?.includes('Bảo trì') ? 'danger' : 'neutral';
  return <span className={`status ${cls}`}><i/>{value}</span>;
}
function ActionMenu({onEdit,onDelete,onApprove}) {
  return (
    <div className="row-actions">
      {onApprove && (
        <button title="Xác nhận đã thu tiền" style={{ color: '#16a34a' }} onClick={onApprove}>
          <Check size={15}/>
        </button>
      )}
      <button title="Sửa" onClick={onEdit}><Pencil size={15}/></button>
      <button title="Xóa" onClick={onDelete}><Trash2 size={15}/></button>
    </div>
  );
}
function Rooms({rooms,allRooms,onAdd,onEdit,onDelete,query,setQuery}) {
  return <><PageHeading eyebrow="PROPERTY" title="Quản lý phòng" description="Quản lý danh sách, tình trạng và thông tin các phòng cho thuê."/><div className="mini-stats"><div><span>Tổng số phòng</span><b>{allRooms.length}</b></div><div><span>Đang cho thuê</span><b>{allRooms.filter(r=>r.status==='Đang thuê').length}</b></div><div><span>Còn trống</span><b>{allRooms.filter(r=>r.status==='Còn trống').length}</b></div><div><span>Đang bảo trì</span><b>{allRooms.filter(r=>r.status==='Bảo trì').length}</b></div></div><Toolbar query={query} setQuery={setQuery} placeholder="Tìm theo số phòng, tên phòng..." button="Thêm phòng" onAdd={onAdd}/><div className="panel table-panel"><div className="panel-head"><div><h3>Danh sách phòng</h3><p>{rooms.length} phòng được tìm thấy</p></div><span className="table-note">Cập nhật theo dữ liệu hệ thống</span></div><div className="table-wrap"><table><thead><tr><th>PHÒNG</th><th>TẦNG</th><th>DIỆN TÍCH</th><th>GIÁ THUÊ / THÁNG</th><th>SỨC CHỨA</th><th>TRẠNG THÁI</th><th></th></tr></thead><tbody>{rooms.map(r=><tr key={r.id}><td><div className="room-cell"><div className="room-thumb" style={{ overflow: 'hidden' }}>{r.image ? <img src={r.image} alt={r.room_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <DoorOpen size={18}/>}</div><div><b>{r.room_number}</b><small>{r.room_name}</small></div></div></td><td>Tầng {r.floor}</td><td>{r.area} m²</td><td className="amount">{money(r.price)}</td><td>{r.max_occupancy} người</td><td><Status value={r.status}/></td><td><ActionMenu onEdit={()=>onEdit(r)} onDelete={()=>onDelete(r.id)}/></td></tr>)}</tbody></table>{rooms.length===0&&<Empty/>}</div></div></>;
}
function Contracts({contracts,users,rooms,onAdd,onEdit,onDelete,query,setQuery}) {
  return <><PageHeading eyebrow="LEASE MANAGEMENT" title="Quản lý hợp đồng" description="Theo dõi thông tin thuê phòng, thời hạn và tiền đặt cọc."/><Toolbar query={query} setQuery={setQuery} placeholder="Tìm theo người thuê, số phòng..." button="Tạo hợp đồng" onAdd={onAdd}/><div className="panel table-panel"><div className="panel-head"><div><h3>Danh sách hợp đồng</h3><p>{contracts.length} hợp đồng trong hệ thống</p></div></div><div className="table-wrap"><table><thead><tr><th>MÃ HĐ</th><th>NGƯỜI THUÊ</th><th>PHÒNG</th><th>NGÀY BẮT ĐẦU</th><th>NGÀY KẾT THÚC</th><th>TIỀN ĐẶT CỌC</th><th>TRẠNG THÁI</th><th></th></tr></thead><tbody>{contracts.map(c=><tr key={c.id}><td className="muted">#HD-{String(c.id).padStart(4,'0')}</td><td><b>{c.tenant}</b></td><td><span className="room-code">{c.room}</span></td><td>{date(c.start_date)}</td><td>{date(c.end_date)}</td><td className="amount">{money(c.deposit)}</td><td><Status value={c.status}/></td><td><ActionMenu onEdit={()=>onEdit(c)} onDelete={()=>onDelete(c.id)}/></td></tr>)}</tbody></table>{contracts.length===0&&<Empty/>}</div></div></>;
}
function InvoiceTable({invoices,compact=false,onEdit,onDelete,onApprove}) {
 return <div className="table-wrap"><table><thead><tr><th>MÃ HÓA ĐƠN</th><th>PHÒNG / NGƯỜI THUÊ</th><th>KỲ THANH TOÁN</th><th>TỔNG TIỀN</th><th>TRẠNG THÁI</th>{!compact&&<th></th>}</tr></thead><tbody>{invoices.map(i=><tr key={i.id}><td className="muted">#INV-{String(i.id).padStart(4,'0')}</td><td><div><b>{i.room}</b><small className="sub-cell">{i.tenant}</small></div></td><td>Tháng {i.month}/{i.year}</td><td className="amount">{money(i.total_amount)}</td><td><Status value={i.status}/></td>{!compact&&<td><ActionMenu onApprove={i.status !== 'Đã thanh toán' && onApprove ? () => onApprove(i.id) : null} onEdit={()=>onEdit(i)} onDelete={()=>onDelete(i.id)}/></td>}</tr>)}</tbody></table>{invoices.length===0&&<Empty/>}</div>;
}
function Invoices({invoices,onAdd,onEdit,onDelete,onApprove,query,setQuery}) {
 const total = invoices.reduce((s,i)=>s+i.total_amount,0);
 return <><PageHeading eyebrow="BILLING" title="Quản lý hóa đơn" description="Theo dõi chi phí hàng tháng và tình trạng thanh toán của người thuê."/><div className="mini-stats"><div><span>Tổng hóa đơn đang hiển thị</span><b>{invoices.length}</b></div><div><span>Tổng giá trị</span><b>{money(total)}</b></div><div><span>Đã thanh toán</span><b>{invoices.filter(i=>i.status==='Đã thanh toán').length}</b></div><div><span>Chưa thanh toán</span><b>{invoices.filter(i=>i.status!=='Đã thanh toán').length}</b></div></div><Toolbar query={query} setQuery={setQuery} placeholder="Tìm theo mã, phòng, người thuê..." button="Tạo hóa đơn" onAdd={onAdd}/><div className="panel table-panel"><div className="panel-head"><div><h3>Danh sách hóa đơn</h3><p>{invoices.length} hóa đơn được tìm thấy</p></div></div><InvoiceTable invoices={invoices} onApprove={onApprove} onEdit={onEdit} onDelete={onDelete}/></div></>;
}
function IssuesPage({issues,allIssues,onStatusChange,onDelete,query,setQuery}) {
  return <>
    <PageHeading eyebrow="MAINTENANCE" title="Báo cáo sự cố" description="Tiếp nhận và cập nhật tiến độ xử lý sự cố từ người thuê phòng."/>
    <div className="mini-stats">
      <div><span>Tổng sự cố</span><b>{allIssues.length}</b></div>
      <div><span>Đang chờ</span><b>{allIssues.filter(i => i.status === 'Đang chờ').length}</b></div>
      <div><span>Đang xử lý</span><b>{allIssues.filter(i => i.status === 'Đang xử lý').length}</b></div>
      <div><span>Đã xử lý</span><b>{allIssues.filter(i => i.status === 'Đã xử lý').length}</b></div>
    </div>
    <Toolbar query={query} setQuery={setQuery} placeholder="Tìm theo phòng, người thuê, nội dung sự cố..."/>
    <div className="panel table-panel">
      <div className="panel-head">
        <div><h3>Danh sách sự cố</h3><p>{issues.length} yêu cầu được tìm thấy</p></div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>MÃ</th>
              <th>PHÒNG / NGƯỜI THUÊ</th>
              <th>NỘI DUNG SỰ CỐ</th>
              <th>NGÀY GỬI</th>
              <th>TRẠNG THÁI</th>
              <th>CẬP NHẬT</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {issues.map(item => (
              <tr key={item.id}>
                <td className="muted">#SC-{String(item.id).padStart(3, '0')}</td>
                <td><div><b>{item.room}</b><small className="sub-cell">{item.tenant}</small></div></td>
                <td><b>{item.title}</b></td>
                <td>{item.date}</td>
                <td><Status value={item.status}/></td>
                <td>
                  <select
                    value={item.status}
                    onChange={e => onStatusChange(item.id, e.target.value)}
                    style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', background: 'white' }}
                  >
                    <option value="Đang chờ">Đang chờ</option>
                    <option value="Đang xử lý">Đang xử lý</option>
                    <option value="Đã xử lý">Đã xử lý</option>
                  </select>
                </td>
                <td>
                  <div className="row-actions">
                    <button title="Xóa" onClick={() => onDelete(item.id)}><Trash2 size={15}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {issues.length === 0 && <Empty/>}
      </div>
    </div>
  </>;
}
function UsersPage({users,onAdd,onEdit,onDelete,query,setQuery}) {
 return <><PageHeading eyebrow="ACCESS CONTROL" title="Người dùng" description="Quản lý tài khoản, thông tin liên hệ và vai trò trong hệ thống."/><Toolbar query={query} setQuery={setQuery} placeholder="Tìm theo tên, username, email..." button="Thêm người dùng" onAdd={onAdd}/><div className="panel table-panel"><div className="panel-head"><div><h3>Danh sách người dùng</h3><p>{users.length} tài khoản</p></div></div><div className="table-wrap"><table><thead><tr><th>NGƯỜI DÙNG</th><th>USERNAME</th><th>EMAIL</th><th>SỐ ĐIỆN THOẠI</th><th>VAI TRÒ</th><th>TRẠNG THÁI</th><th></th></tr></thead><tbody>{users.map(u=><tr key={u.id}><td><div className="user-cell"><div className="user-avatar">{u.full_name.split(' ').slice(-1)[0][0]}</div><b>{u.full_name}</b></div></td><td className="muted">@{u.username}</td><td>{u.email}</td><td>{u.phone_number}</td><td><span className="role-pill">{u.role}</span></td><td><Status value={u.status}/></td><td><ActionMenu onEdit={()=>onEdit(u)} onDelete={()=>onDelete(u.id)}/></td></tr>)}</tbody></table>{users.length===0&&<Empty/>}</div></div></>;
}
function Empty(){return <div className="empty-state">Không tìm thấy dữ liệu phù hợp.</div>}

function Modal({type,editing,users,rooms,contracts,onClose,onSave}) {
 const title = {room:'phòng',user:'người dùng',contract:'hợp đồng',invoice:'hóa đơn'}[type];
 const [form,setForm] = useState(() => {
   if(editing) return {...editing};
   if(type==='room') return {room_number:'',room_name:'',floor:1,area:'',price:'',max_occupancy:2,status:'Còn trống',description:'',image:''};
   if(type==='user') return {username:'',full_name:'',email:'',phone_number:'',role:'Người thuê',status:'Hoạt động'};
   if(type==='contract') return {user_id:users[0]?.id||'',room_id:rooms.find(r=>r.status==='Còn trống')?.id||rooms[0]?.id||'',start_date:'2026-11-01',end_date:'2027-10-31',deposit:'',status:'Đang hiệu lực'};
   return {contract_id:contracts[0]?.id||'',month:11,year:2026,room_price:'',electricity_cost:0,water_cost:0,other_fees:0,total_amount:0,status:'Chưa thanh toán'};
 });
 const set = (key,value) => setForm(f=>({...f,[key]:value}));
 const field = (label,key,opts={}) => <label className="form-field"><span>{label}</span>{opts.options ? <select value={form[key]??''} onChange={e=>set(key,e.target.value)}>{opts.options.map(o=><option value={o.value} key={o.value}>{o.label}</option>)}</select> : opts.textarea ? <textarea rows="3" value={form[key]??''} onChange={e=>set(key,e.target.value)} /> : <input type={opts.type||'text'} min={opts.min} step={opts.step} value={form[key]??''} onChange={e=>set(key,e.target.value)} placeholder={opts.placeholder||''} required={opts.required!==false}/> }</label>;
 const submit = e => { e.preventDefault(); let data={...form}; if(type==='room'){['floor','area','price','max_occupancy'].forEach(k=>data[k]=Number(data[k]));} if(type==='contract'){data.user_id=Number(data.user_id);data.room_id=Number(data.room_id);data.deposit=Number(data.deposit);data.tenant=users.find(u=>u.id===data.user_id)?.full_name||'Chưa chọn';data.room=rooms.find(r=>r.id===data.room_id)?.room_number||'—';} if(type==='invoice'){['contract_id','month','year','room_price','electricity_cost','water_cost','other_fees'].forEach(k=>data[k]=Number(data[k]));data.total_amount=data.room_price+data.electricity_cost+data.water_cost+data.other_fees;const c=contracts.find(x=>x.id===data.contract_id);data.room=c?.room||'—';data.tenant=c?.tenant||'—';} onSave(data); };
 const total = Number(form.room_price||0)+Number(form.electricity_cost||0)+Number(form.water_cost||0)+Number(form.other_fees||0);
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><form className="modal" onSubmit={submit}><div className="modal-head"><div><span className="eyebrow">{editing?'UPDATE':'CREATE NEW'}</span><h2>{editing?'Chỉnh sửa':'Thêm'} {title}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X size={19}/></button></div><div className="modal-body">
 {type==='room'&&<>
   <div className="form-grid">
     {field('Số phòng','room_number')}
     {field('Tên phòng','room_name')}
     {field('Tầng','floor',{type:'number'})}
     {field('Diện tích (m²)','area',{type:'number',step:'0.1'})}
     {field('Giá thuê (VNĐ/tháng)','price',{type:'number'})}
     {field('Số người tối đa','max_occupancy',{type:'number'})}
     {field('Trạng thái','status',{options:['Còn trống','Đang thuê','Bảo trì'].map(x=>({value:x,label:x}))})}
     {field('Link ảnh minh họa (URL)','image',{placeholder:'https://...',required:false})}
     {field('Mô tả','description',{textarea:true,required:false})}
   </div>
   {form.image && (
     <div style={{marginTop:'12px'}}>
       <span style={{fontSize:'12px',color:'#6b7280',display:'block',marginBottom:'6px'}}>Xem trước ảnh phòng:</span>
       <img src={form.image} alt="Preview" style={{width:'100%',maxHeight:'160px',objectFit:'cover',borderRadius:'10px',border:'1px solid #e5e7eb'}} />
     </div>
   )}
 </>}
 {type==='user'&&<div className="form-grid">{field('Họ và tên','full_name')}{field('Tên đăng nhập','username')}{field('Email','email',{type:'email'})}{field('Số điện thoại','phone_number')}{field('Vai trò','role',{options:['Người thuê','Admin'].map(x=>({value:x,label:x}))})}{field('Trạng thái','status',{options:['Hoạt động','Tạm khóa'].map(x=>({value:x,label:x}))})}</div>}
 {type==='contract'&&<div className="form-grid">{field('Người thuê','user_id',{options:users.map(u=>({value:u.id,label:u.full_name}))})}{field('Phòng','room_id',{options:rooms.map(r=>({value:r.id,label:`${r.room_number} - ${r.room_name}`}))})}{field('Ngày bắt đầu','start_date',{type:'date'})}{field('Ngày kết thúc','end_date',{type:'date'})}{field('Tiền đặt cọc (VNĐ)','deposit',{type:'number'})}{field('Trạng thái','status',{options:['Đang hiệu lực','Đã kết thúc','Đã hủy'].map(x=>({value:x,label:x}))})}</div>}
 {type==='invoice'&&<><div className="form-grid">{field('Hợp đồng','contract_id',{options:contracts.map(c=>({value:c.id,label:`${c.room} - ${c.tenant}`}))})}{field('Tháng','month',{type:'number',min:1})}{field('Năm','year',{type:'number'})}{field('Tiền phòng (VNĐ)','room_price',{type:'number'})}{field('Tiền điện (VNĐ)','electricity_cost',{type:'number'})}{field('Tiền nước (VNĐ)','water_cost',{type:'number'})}{field('Chi phí khác (VNĐ)','other_fees',{type:'number'})}{field('Trạng thái','status',{options:['Chưa thanh toán','Chờ xác nhận','Đã thanh toán'].map(x=>({value:x,label:x}))})}</div><div className="total-preview"><span>Tổng tiền dự kiến</span><b>{money(total)}</b></div></>}
 </div><div className="modal-footer"><button type="button" className="btn btn-light" onClick={onClose}>Hủy</button><button className="btn btn-primary" type="submit">{editing?'Lưu thay đổi':'Lưu dữ liệu'}</button></div></form></div>;
}

export default App;