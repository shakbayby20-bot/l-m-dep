// Hiệu ứng xuất hiện khi cuộn trang
document.addEventListener("DOMContentLoaded", function () {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
});

// =========================================================
// FORM ĐẶT BÀN / LIÊN HỆ
// Lưu dữ liệu JSON vào localStorage, xuất Excel bằng SheetJS.
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const KEY = "datBanHighlands";
  let danhSach = [];
  try { danhSach = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { danhSach = []; }

  const soLuong = document.getElementById("soLuong");
  const ds = document.getElementById("dsLienHe");

  function luu() { localStorage.setItem(KEY, JSON.stringify(danhSach)); }
  function thoat(s){ const d=document.createElement("div"); d.textContent=s||""; return d.innerHTML; }

  function hienThi() {
    soLuong.textContent = "Đã lưu: " + danhSach.length + " yêu cầu";
    ds.innerHTML = danhSach.map(function (x) {
      return "<li><strong>" + thoat(x["Họ tên"]) + "</strong> — " + thoat(x["Số điện thoại"]) +
             "<span>" + thoat(x["Ngày gửi"]) + "</span></li>";
    }).join("");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const item = {
      "Họ tên": document.getElementById("hoTen").value.trim(),
      "Số điện thoại": document.getElementById("soDienThoai").value.trim(),
      "Email": document.getElementById("email").value.trim(),
      "Nội dung": document.getElementById("noiDung").value.trim(),
      "Ngày gửi": new Date().toLocaleString("vi-VN")
    };
    danhSach.push(item);
    luu(); hienThi(); form.reset();
    alert("Đã gửi yêu cầu! Tổng cộng: " + danhSach.length);
  });

  document.getElementById("btnExport").addEventListener("click", function () {
    if (danhSach.length === 0) { alert("Chưa có dữ liệu để xuất."); return; }
    const ws = XLSX.utils.json_to_sheet(danhSach);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "DatBan");
    XLSX.writeFile(wb, "DatBan-Highlands.xlsx");
  });

  document.getElementById("btnClear").addEventListener("click", function () {
    if (!confirm("Xóa toàn bộ danh sách đã lưu?")) return;
    danhSach = []; luu(); hienThi();
  });

  hienThi();
});