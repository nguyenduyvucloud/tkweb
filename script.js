"use strict";

const THEME_KEY = "portfolio_theme_vu";

const PROJECTS = [
  {
    id: "portfolio-tkw",
    name: "Website Portfolio Cá Nhân",
    category: "Website",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='375'%3E%3Crect width='600' height='375' fill='%231e3a5f'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-size='28' font-family='Arial'%3EPortfolio - Duy Vu%3C/text%3E%3C/svg%3E",
    goal: "Giới thiệu bản thân, kỹ năng, học vấn và các dự án học tập trên một trang cuộn dọc.",
    tech: "HTML5, CSS3 (Flexbox, Grid), JavaScript thuần",
    role: "Thiết kế giao diện, dựng bố cục responsive và lập trình tương tác (đồ án cuối kỳ).",
    link: "#home",
    details: {
      problem: "Cần trình bày đầy đủ 8 khu vực theo yêu cầu đề tài cuối kỳ mà không dùng framework hay thư viện ngoài.",
      features: "Menu thu gọn mobile, đổi giao diện sáng/tối lưu localStorage, lọc dự án, hộp thoại chi tiết, kiểm tra form liên hệ.",
      contribution: "Tự viết toàn bộ mã nguồn HTML/CSS/JS và kiểm thử ở 390px, 768px, 1280px.",
      challenge: "Thanh điều hướng cố định dễ che tiêu đề khi cuộn neo -> xử lý bằng scroll-margin-top.",
      outcome: "Hoàn thiện website chạy ổn định, dễ đọc và dễ mở rộng khi đi thực tập."
    }
  },
  {
    id: "quan-ly-thu-vien",
    name: "Quản Lý Thư Viện (Java OOP)",
    category: "Application",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='375'%3E%3Crect width='600' height='375' fill='%2314532d'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23dcfce7' font-size='26' font-family='Arial'%3EJava Library App%3C/text%3E%3C/svg%3E",
    goal: "Quản lý danh sách Sách giáo khoa và Sách tham khảo bằng lập trình hướng đối tượng.",
    tech: "Java, OOP (Kế thừa), ArrayList, GitHub",
    role: "Thực hiện cá nhân (bài tập thực hành học phần Lập trình hướng đối tượng).",
    link: "https://github.com",
    details: {
      problem: "Phân loại nhiều loại sách có thuộc tính chung và riêng, cần thêm/tìm/tính toán dễ dàng.",
      features: "Thiết kế lớp cha/lớp con, lưu trữ bằng ArrayList, nhập xuất dữ liệu và tính thành tiền.",
      contribution: "Tự cài đặt các lớp, kiểm thử dữ liệu nhập và đưa mã nguồn lên GitHub.",
      challenge: "Tránh lặp mã giữa các loại sách -> tách lớp cơ sở dùng chung và ghi đè phương thức.",
      outcome: "Nắm chắc tư duy kế thừa, đa hình và quản lý phiên bản với Git."
    }
  },
  {
    id: "sql-ui-forms",
    name: "Giao Diện Biểu Mẫu & Ràng Buộc SQL",
    category: "Thiết kế giao diện",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='375'%3E%3Crect width='600' height='375' fill='%23334155'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23e2e8f0' font-size='26' font-family='Arial'%3EUI &amp; Validation%3C/text%3E%3C/svg%3E",
    goal: "Thiết kế thẻ thông tin, bộ lọc và form kiểm tra dữ liệu phía trình duyệt đồng bộ với logic CSDL.",
    tech: "HTML5, CSS3, JavaScript (DOM, RegExp)",
    role: "Thực hiện cá nhân (bài tập thực hành Thiết kế web & Cơ sở dữ liệu).",
    link: "#contact",
    details: {
      problem: "Người dùng dễ nhập thiếu hoặc sai định dạng email, để trống toàn khoảng trắng khi gửi biểu mẫu.",
      features: "Kiểm tra trực tiếp bằng RegExp, báo lỗi rõ ngay dưới từng ô nhập, hỗ trợ focus-visible.",
      contribution: "Viết hàm validate tách biệt, đảm bảo khả năng truy cập cơ bản cho bàn phím.",
      challenge: "Ngăn trình duyệt tải lại trang khi submit lỗi -> sử dụng event.preventDefault().",
      outcome: "Hiểu rõ mối liên hệ giữa kiểm tra dữ liệu đầu vào ở Frontend và ràng buộc trong SQL."
    }
  }
];

function applyTheme(isDark, toggleBtn) {
  document.body.classList.toggle("dark-theme", isDark);
  toggleBtn.setAttribute("aria-pressed", String(isDark));
  toggleBtn.textContent = isDark ? "Giao diện: Tối" : "Giao diện: Sáng";
}

function initTheme() {
  const toggleBtn = document.querySelector("#theme-toggle");
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved === "dark", toggleBtn);

  toggleBtn.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("dark-theme");
    localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
    applyTheme(nextDark, toggleBtn);
  });
}

function initMobileMenu() {
  const toggleBtn = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#main-nav");

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function renderProjects(filterCategory) {
  const grid = document.querySelector("#projects-grid");
  const list = filterCategory === "all"
    ? PROJECTS
    : PROJECTS.filter((item) => item.category === filterCategory);

  grid.innerHTML = list.map((item) => `
    <article class="card project-card">
      <img src="${item.image}" alt="Ảnh minh họa dự án ${item.name}" width="600" height="375">
      <div class="project-meta">${item.category} · ${item.tech}</div>
      <h3>${item.name}</h3>
      <p>${item.goal}</p>
      <p class="project-meta"><strong>Vai trò:</strong> ${item.role}</p>
      <div class="project-actions">
        <button type="button" class="btn btn-primary detail-btn" data-id="${item.id}">Xem chi tiết</button>
        <a href="${item.link}" class="btn btn-outline">Liên kết dự án</a>
      </div>
    </article>
  `).join("");
}

function initProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });
}

function initProjectModal() {
  const grid = document.querySelector("#projects-grid");
  const modal = document.querySelector("#project-modal");
  const titleEl = document.querySelector("#modal-title");
  const bodyEl = document.querySelector("#modal-body");
  const closeBtn = document.querySelector("#modal-close");
  let lastFocused = null;

  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    lastFocused = document.activeElement;
    titleEl.textContent = project.name;
    bodyEl.innerHTML = `
      <p><strong>Nhóm:</strong> ${project.category} | <strong>Công nghệ:</strong> ${project.tech}</p>
      <p><strong>Bài toán cần giải quyết:</strong> ${project.details.problem}</p>
      <p><strong>Các chức năng chính:</strong> ${project.details.features}</p>
      <p><strong>Đóng góp cá nhân:</strong> ${project.details.contribution}</p>
      <p><strong>Khó khăn và cách xử lý:</strong> ${project.details.challenge}</p>
      <p><strong>Kết quả / bài học rút ra:</strong> ${project.details.outcome}</p>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    if (lastFocused) lastFocused.focus();
  }

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".detail-btn");
    if (btn) openModal(btn.dataset.id);
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function validateContactForm(values) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name) errors.name = "Vui lòng nhập họ tên (không chỉ khoảng trắng).";
  if (!emailRegex.test(values.email)) errors.email = "Email chưa đúng định dạng cơ bản.";
  if (values.subject.length < 5) errors.subject = "Chủ đề phải có ít nhất 5 ký tự.";
  if (values.message.length < 20) errors.message = "Nội dung phải có ít nhất 20 ký tự.";

  return errors;
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  const statusEl = document.querySelector("#form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = {
      name: document.querySelector("#name").value.trim(),
      email: document.querySelector("#email").value.trim(),
      subject: document.querySelector("#subject").value.trim(),
      message: document.querySelector("#message").value.trim()
    };

    const errors = validateContactForm(values);
    ["name", "email", "subject", "message"].forEach((field) => {
      const errEl = document.querySelector(`#${field}-error`);
      errEl.textContent = errors[field] || "";
    });

    if (Object.keys(errors).length > 0) {
      statusEl.textContent = "Vui lòng kiểm tra lại các trường báo lỗi.";
      statusEl.className = "form-status fail";
      return;
    }

    statusEl.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
    statusEl.className = "form-status ok";
    form.reset();
  });
}

function initFooterActions() {
  const yearEl = document.querySelector("#current-year");
  const backToTopBtn = document.querySelector("#back-to-top");

  yearEl.textContent = String(new Date().getFullYear());

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

initTheme();
initMobileMenu();
renderProjects("all");
initProjectFilter();
initProjectModal();
initContactForm();
initFooterActions();