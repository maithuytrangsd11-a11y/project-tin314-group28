import React from 'react';

export default function Jobs() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-inter">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-surface-container-low">
        <div className="flex justify-between items-center px-8 h-20 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-black text-[#1B263B] dark:text-slate-100 font-headline tracking-tight">FTU Internship Hub</span>
            <div className="hidden md:flex items-center gap-6">
              <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/">Trang chủ</a>
              <a className="text-[#008080] dark:text-teal-400 font-extrabold border-b-2 border-[#008080] pb-1" href="/jobs">Việc làm</a>
              <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/pricing">Bảng giá</a>
              <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/employer/dashboard">Dành cho nhà tuyển dụng</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/auth" className="text-on-surface-variant font-bold hover:text-primary transition-colors">Đăng nhập</a>
            <a href="/auth" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">Đăng ký</a>
          </div>
        </div>
      </nav>
      {/* Main Content */}
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-8 max-w-screen-2xl mx-auto w-full flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-surface-container-low p-6 sticky top-28">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-extrabold text-[#1B263B] font-headline">Bộ lọc tìm kiếm</h2>
              <button className="text-sm text-secondary font-bold hover:underline">Xóa lọc</button>
            </div>
            {/* Search Input */}
            <div className="mb-6 relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all text-sm" placeholder="Tìm tên công việc, công ty..." type="text" />
            </div>
            {/* Filter Groups */}
            <div className="space-y-6">
              {/* Ngành nghề */}
              <div>
                <h3 className="font-bold text-on-surface mb-3 text-sm uppercase tracking-widest">Ngành nghề</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Marketing / Truyền thông</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Tài chính / Ngân hàng</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Logistics / Xuất nhập khẩu</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Kế toán / Kiểm toán</span>
                  </label>
                  <button className="text-xs text-secondary font-bold mt-1 hover:underline">Xem thêm</button>
                </div>
              </div>
              {/* Hình thức */}
              <div>
                <h3 className="font-bold text-on-surface mb-3 text-sm uppercase tracking-widest">Hình thức</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Toàn thời gian</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Bán thời gian</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Làm việc từ xa (Remote)</span>
                  </label>
                </div>
              </div>
              {/* Địa điểm */}
              <div>
                <h3 className="font-bold text-on-surface mb-3 text-sm uppercase tracking-widest">Địa điểm</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Hà Nội</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">TP. Hồ Chí Minh</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" type="checkbox" />
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Đà Nẵng</span>
                  </label>
                </div>
              </div>
            </div>
            <button className="w-full mt-8 bg-primary text-white py-3 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-md shadow-primary/20">Áp dụng bộ lọc</button>
          </div>
        </aside>
        {/* Job Listings */}
        <div className="flex-1">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h1 className="text-2xl font-black text-primary font-headline tracking-tight">Việc làm mới nhất</h1>
              <p className="text-on-surface-variant text-sm mt-1">Tìm thấy 124 cơ hội thực tập phù hợp với bạn.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-on-surface-variant font-medium">Sắp xếp theo:</span>
              <select className="bg-surface-container-low border border-surface-container-high rounded-lg px-3 py-1.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-secondary/40 cursor-pointer">
                <option>Mới nhất</option>
                <option>Lương cao nhất</option>
                <option>Hạn nộp gần nhất</option>
              </select>
            </div>
          </div>
          {/* Job List */}
          <div className="space-y-4">
            {/* Job Card 1 - Premium */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-secondary/30 hover:shadow-md hover:border-secondary transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-secondary/20 to-transparent w-32 h-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> Nổi bật
              </div>
              <div className="flex gap-5">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-white border border-surface-container-low flex items-center justify-center p-2 shadow-sm">
                  <img alt="Company Logo" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#1B263B] font-headline group-hover:text-secondary transition-colors mb-1">Thực tập sinh Marketing (Brand Team)</h3>
                  <p className="text-sm font-medium text-on-surface-variant mb-3">Vinamilk Vietnam</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">location_on</span> TP.HCM
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">schedule</span> Full-time
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">payments</span> Có lương
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-surface-container-low">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">timer</span> Hạn nộp: 25/11/2024
                    </span>
                    <div className="flex gap-2">
                      <button className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors" title="Lưu tin">
                        <span className="material-symbols-outlined text-xl">favorite_border</span>
                      </button>
                      <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity shadow-sm">Ứng tuyển</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Job Card 2 */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container-low hover:shadow-md hover:border-primary/30 transition-all group">
              <div className="flex gap-5">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-white border border-surface-container-low flex items-center justify-center p-2 shadow-sm">
                  <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center font-black text-xl rounded-full">S</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#1B263B] font-headline group-hover:text-primary transition-colors mb-1">Business Analyst Intern</h3>
                  <p className="text-sm font-medium text-on-surface-variant mb-3">Shopee Vietnam</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">location_on</span> Hà Nội
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">schedule</span> Full-time
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-surface-container-low">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">timer</span> Hạn nộp: 30/11/2024
                    </span>
                    <div className="flex gap-2">
                      <button className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors" title="Lưu tin">
                        <span className="material-symbols-outlined text-xl">favorite_border</span>
                      </button>
                      <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity shadow-sm">Ứng tuyển</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Job Card 3 */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container-low hover:shadow-md hover:border-primary/30 transition-all group">
              <div className="flex gap-5">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-white border border-surface-container-low flex items-center justify-center p-2 shadow-sm">
                  <div className="w-10 h-10 bg-red-600 text-white flex items-center justify-center font-black text-xl rounded-full">T</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#1B263B] font-headline group-hover:text-primary transition-colors mb-1">Thực tập sinh Kế toán</h3>
                  <p className="text-sm font-medium text-on-surface-variant mb-3">Techcombank</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">location_on</span> TP.HCM
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">schedule</span> Part-time
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">payments</span> Thỏa thuận
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-surface-container-low">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">timer</span> Hạn nộp: 15/12/2024
                    </span>
                    <div className="flex gap-2">
                      <button className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors" title="Lưu tin">
                        <span className="material-symbols-outlined text-xl">favorite_border</span>
                      </button>
                      <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity shadow-sm">Ứng tuyển</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Pagination Placeholder */}
            <div className="flex justify-center items-center gap-2 mt-8 pt-4">
              <button className="w-10 h-10 rounded-lg border border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors disabled:opacity-50" disabled>
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold shadow-sm">1</button>
              <button className="w-10 h-10 rounded-lg border border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors font-bold">2</button>
              <button className="w-10 h-10 rounded-lg border border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors font-bold">3</button>
              <span className="text-on-surface-variant">...</span>
              <button className="w-10 h-10 rounded-lg border border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 py-8 w-full max-w-screen-2xl mx-auto">
          <div className="mb-4 md:mb-0">
            <span className="font-manrope font-bold text-[#1B263B] dark:text-white">FTU Internship Hub</span>
            <span className="mx-2 text-slate-300">|</span>
            <span className="font-inter text-xs text-slate-500 dark:text-slate-400">© 2024 FTU Internship Hub. All rights reserved.</span>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Liên hệ</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Điều khoản</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Bảo mật</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Hỗ trợ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
