import React, { useState } from 'react';
import { 
  Home, FileText, CreditCard, Wrench, LogOut, 
  CheckCircle2, AlertCircle, QrCode, Send, Building2 
} from 'lucide-react';

export default function TenantPortal({ onSwitchToAdmin }) {
  const [showQR, setShowQR] = useState(false);
  const [issueText, setIssueText] = useState('');
  const [issues, setIssues] = useState([
    { id: 1, title: 'Đèn hành lang tầng 1 nhấp nháy', date: '10/11/2026', status: 'Đã xử lý' }
  ]);

  const handleSendIssue = (e) => {
    e.preventDefault();
    if (!issueText.trim()) return;
    setIssues([
      { id: Date.now(), title: issueText, date: '18/11/2026', status: 'Đang chờ' },
      ...issues
    ]);
    setIssueText('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Building2 size={22} />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-900 leading-tight">roomly</h1>
            <p className="text-xs text-slate-500">Cổng thông tin Người thuê</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Nguyễn Văn An</p>
            <p className="text-xs text-indigo-600 font-medium">Phòng P.101 • Tòa nhà Roomly</p>
          </div>
          {onSwitchToAdmin && (
            <button
              onClick={onSwitchToAdmin}
              className="flex items-center gap-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg transition"
            >
              <LogOut size={15} />
              Về trang Admin
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Thông tin tổng quan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Thông tin Phòng & Hợp đồng */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                <Home size={20} />
                <h2>Thông tin phòng thuê</h2>
              </div>
              <span className="text-xs font-medium bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full">
                Đang hiệu lực
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 text-sm">
              <div>
                <p className="text-slate-400 text-xs">Mã phòng</p>
                <p className="font-semibold text-slate-800 mt-0.5">P.101 (Tầng 1)</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Giá thuê phòng</p>
                <p className="font-semibold text-slate-800 mt-0.5">3.500.000 đ/tháng</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Tiền cọc</p>
                <p className="font-semibold text-slate-800 mt-0.5">3.500.000 đ</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Thời hạn hợp đồng</p>
                <p className="font-semibold text-slate-800 mt-0.5">01/06/2026 - 01/06/2027</p>
              </div>
            </div>
          </div>

          {/* Card 2: Hóa đơn tháng hiện tại */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                  <CreditCard size={20} />
                  <h2>Hóa đơn tháng 11/2026</h2>
                </div>
                <span className="text-xs font-medium bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <AlertCircle size={13} /> Chờ thanh toán
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm border-t border-slate-100 pt-3">
                <div className="flex justify-between text-slate-600">
                  <span>Tiền phòng tháng 11</span>
                  <span>3.500.000 đ</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tiền điện (120 kWh × 3.800đ)</span>
                  <span>456.000 đ</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tiền nước & Dịch vụ</span>
                  <span>150.000 đ</span>
                </div>
                <div className="flex justify-between font-bold text-base text-slate-900 border-t border-slate-100 pt-2">
                  <span>Tổng cộng</span>
                  <span className="text-indigo-600">4.106.000 đ</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowQR(!showQR)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <QrCode size={18} />
              {showQR ? 'Ẩn mã QR thanh toán' : 'Thanh toán chuyển khoản (QR)'}
            </button>

            {showQR && (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
                <p className="text-xs text-slate-500">Quét mã bằng ứng dụng ngân hàng để thanh toán</p>
                <div className="w-36 h-36 mx-auto bg-white border border-slate-200 rounded-lg flex items-center justify-center text-xs text-slate-400">
                  [Mã QR VietQR mẫu]
                </div>
                <p className="text-xs font-medium text-slate-700">Nội dung: P101 THANH TOAN T11</p>
              </div>
            )}
          </div>
        </div>

        {/* Khu vực Báo cáo sự cố & Lịch sử */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Form báo cáo sự cố */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold">
              <Wrench size={20} />
              <h2>Báo cáo sự cố / Yêu cầu hỗ trợ</h2>
            </div>

            <form onSubmit={handleSendIssue} className="flex gap-2">
              <input
                type="text"
                value={issueText}
                onChange={(e) => setIssueText(e.target.value)}
                placeholder="Nhập sự cố cần hỗ trợ (VD: Hỏng vòi nước...)"
                className="flex-1 text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-1.5 text-sm font-medium transition"
              >
                <Send size={16} /> Gửi
              </button>
            </form>

            <div className="space-y-2 pt-2">
              {issues.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-sm">
                  <div>
                    <p className="font-medium text-slate-800">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.date}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    item.status === 'Đã xử lý' 
                      ? 'bg-emerald-50 text-emerald-600' 
                      : 'bg-amber-50 text-amber-600'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Lịch sử thanh toán */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold">
              <FileText size={20} />
              <h2>Lịch sử hóa đơn</h2>
            </div>

            <div className="divide-y divide-slate-100 text-sm">
              {[
                { month: 'Tháng 10/2026', amount: '4.020.000 đ', date: '03/10/2026' },
                { month: 'Tháng 09/2026', amount: '3.980.000 đ', date: '02/09/2026' },
                { month: 'Tháng 08/2026', amount: '4.150.000 đ', date: '04/08/2026' },
              ].map((bill, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800">{bill.month}</p>
                    <p className="text-xs text-slate-400">Thanh toán ngày {bill.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-800">{bill.amount}</p>
                    <span className="text-xs text-emerald-600 inline-flex items-center gap-1">
                      <CheckCircle2 size={12} /> Đã thanh toán
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}