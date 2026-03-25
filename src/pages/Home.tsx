import React from 'react';

export default function Home() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-inter">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-surface-container-low">
        <div className="flex justify-between items-center px-8 h-20 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-black text-[#1B263B] dark:text-slate-100 font-headline tracking-tight">FTU Internship Hub</span>
            <div className="hidden md:flex items-center gap-6">
              <a className="text-[#008080] dark:text-teal-400 font-extrabold border-b-2 border-[#008080] pb-1" href="/">Trang chủ</a>
              <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/jobs">Việc làm</a>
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
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-surface-container-lowest py-20 lg:py-32 border-b border-surface-container-low">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent pointer-events-none"></div>
          <div className="max-w-screen-xl mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-8 border border-primary/20">
              <span className="material-symbols-outlined text-base">campaign</span>
              Nền tảng thực tập dành riêng cho sinh viên Ngoại Thương
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#1B263B] font-headline tracking-tight leading-tight mb-6">
              Khởi đầu sự nghiệp <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">đầy triển vọng</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Kết nối sinh viên FTU với hàng ngàn cơ hội thực tập chất lượng từ các doanh nghiệp hàng đầu. Xây dựng hồ sơ, ứng tuyển dễ dàng và theo dõi tiến độ ngay trên một nền tảng.
            </p>
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-xl shadow-primary/5 flex flex-col md:flex-row gap-2 border border-surface-container-low">
              <div className="flex-1 flex items-center px-4 py-3 bg-surface-container-lowest rounded-xl">
                <span className="material-symbols-outlined text-on-surface-variant mr-3">search</span>
                <input className="w-full bg-transparent border-none outline-none text-on-surface placeholder-on-surface-variant font-medium" placeholder="Tìm kiếm công việc, công ty..." type="text" />
              </div>
              <div className="w-px bg-surface-container-low hidden md:block my-2"></div>
              <div className="flex-1 flex items-center px-4 py-3 bg-surface-container-lowest rounded-xl">
                <span className="material-symbols-outlined text-on-surface-variant mr-3">location_on</span>
                <select className="w-full bg-transparent border-none outline-none text-on-surface font-medium appearance-none cursor-pointer">
                  <option value="">Tất cả địa điểm</option>
                  <option value="hn">Hà Nội</option>
                  <option value="hcm">TP. Hồ Chí Minh</option>
                  <option value="dn">Đà Nẵng</option>
                </select>
              </div>
              <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-fixed-dim transition-colors flex items-center justify-center gap-2 md:w-auto w-full">
                Tìm kiếm
              </button>
            </div>
            {/* Popular Tags */}
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium text-on-surface-variant">
              <span>Từ khóa phổ biến:</span>
              <a className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4" href="#">Marketing</a>
              <a className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4" href="#">Business Analyst</a>
              <a className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4" href="#">Logistics</a>
              <a className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4" href="#">Tài chính</a>
            </div>
          </div>
        </section>
        {/* Stats Section */}
        <section className="py-16 bg-white border-b border-surface-container-low">
          <div className="max-w-screen-xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-primary font-headline mb-2">5,000+</div>
              <div className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Sinh viên</div>
            </div>
            <div>
              <div className="text-4xl font-black text-secondary font-headline mb-2">1,200+</div>
              <div className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Doanh nghiệp</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary font-headline mb-2">3,500+</div>
              <div className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Cơ hội thực tập</div>
            </div>
            <div>
              <div className="text-4xl font-black text-secondary font-headline mb-2">95%</div>
              <div className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Tỷ lệ phản hồi</div>
            </div>
          </div>
        </section>
        {/* Featured Jobs Section */}
        <section className="py-20 bg-surface-container-lowest">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-black text-[#1B263B] font-headline tracking-tight mb-4">Việc làm nổi bật</h2>
                <p className="text-on-surface-variant font-medium">Khám phá những cơ hội thực tập hấp dẫn nhất dành cho bạn.</p>
              </div>
              <a className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline" href="/jobs">
                Xem tất cả <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Job Card 1 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-container-low hover:shadow-md hover:border-primary/30 transition-all group relative overflow-hidden flex flex-col h-full">
                <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> Nổi bật
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-surface-container-lowest border border-surface-container-low flex items-center justify-center p-2">
                    <img alt="Company Logo" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1B263B] font-headline group-hover:text-primary transition-colors line-clamp-1">Thực tập sinh Marketing</h3>
                    <p className="text-sm font-medium text-on-surface-variant">Vinamilk Vietnam</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">location_on</span> TP.HCM
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> Full-time
                  </span>
                </div>
                <div className="mt-auto pt-4 border-t border-surface-container-low flex justify-between items-center">
                  <span className="text-primary font-bold text-sm">Thỏa thuận</span>
                  <button className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Chi tiết</button>
                </div>
              </div>
              {/* Job Card 2 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-container-low hover:shadow-md hover:border-primary/30 transition-all group relative overflow-hidden flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xl">S</div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1B263B] font-headline group-hover:text-primary transition-colors line-clamp-1">Business Analyst Intern</h3>
                    <p className="text-sm font-medium text-on-surface-variant">Shopee Vietnam</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">location_on</span> Hà Nội
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> Full-time
                  </span>
                </div>
                <div className="mt-auto pt-4 border-t border-surface-container-low flex justify-between items-center">
                  <span className="text-primary font-bold text-sm">Có lương</span>
                  <button className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Chi tiết</button>
                </div>
              </div>
              {/* Job Card 3 */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-container-low hover:shadow-md hover:border-primary/30 transition-all group relative overflow-hidden flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-xl">T</div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1B263B] font-headline group-hover:text-primary transition-colors line-clamp-1">Thực tập sinh Kế toán</h3>
                    <p className="text-sm font-medium text-on-surface-variant">Techcombank</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">location_on</span> TP.HCM
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> Part-time
                  </span>
                </div>
                <div className="mt-auto pt-4 border-t border-surface-container-low flex justify-between items-center">
                  <span className="text-primary font-bold text-sm">Thỏa thuận</span>
                  <button className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Chi tiết</button>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center md:hidden">
              <a className="inline-flex items-center gap-2 text-primary font-bold hover:underline" href="/jobs">
                Xem tất cả <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-20 bg-primary text-white text-center px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black font-headline mb-6">Sẵn sàng bắt đầu hành trình của bạn?</h2>
            <p className="text-primary-fixed-dim text-lg mb-10">Tạo hồ sơ ngay hôm nay để không bỏ lỡ những cơ hội thực tập tốt nhất dành riêng cho sinh viên Ngoại Thương.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/auth" className="bg-white text-primary px-8 py-4 rounded-xl font-black text-lg hover:bg-surface-container-lowest transition-colors shadow-lg">
                Tạo tài khoản sinh viên
              </a>
              <a href="/pricing" className="bg-primary-container text-white px-8 py-4 rounded-xl font-black text-lg hover:bg-primary-fixed transition-colors border border-primary-fixed-dim/30">
                Đăng tin tuyển dụng
              </a>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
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
