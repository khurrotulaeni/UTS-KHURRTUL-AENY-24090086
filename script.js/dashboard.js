const summary = {
  totalProducts: 120,
  totalSales: 85,
  totalRevenue: 12500000,
};

function formatRupiah(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("totalProducts").textContent = summary.totalProducts;
  document.getElementById("totalSales").textContent = summary.totalSales;
  document.getElementById("totalRevenue").textContent = formatRupiah(summary.totalRevenue);

  document.getElementById("btnViewProducts").onclick = () => {
  window.location.href = "product.html"; 
};

  document.getElementById("logoutBtn").onclick = () => {
    showLogout();
  };
});

function showLogout() {
  const box = document.getElementById("customAlert");
  const text = document.getElementById("alertText");

  text.textContent = "Yakin ingin logout?";
  box.classList.remove("hidden");

  document.getElementById("alertConfirmBtn").onclick = () => {
    box.classList.add("hidden");
    window.location.href = "index.html";
  };

  document.getElementById("alertCancelBtn").onclick = () => {
    box.classList.add("hidden");
  };
}
