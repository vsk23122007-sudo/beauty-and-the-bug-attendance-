let attended = 0, total = 0;
const el = (id) => document.getElementById(id);

function render() {
  const pct = total === 0 ? 0 : (attended / total) * 100;
  el("attendedVal").textContent = attended;
  el("totalVal").textContent = total;
  el("pctVal").textContent = pct.toFixed(1) + "%";
  const badge = el("statusBadge");
  if (total === 0) { badge.textContent = "No data"; badge.style.background = "#e2e8f0"; badge.style.color = "#141824"; }
  else if (pct >= 75) { badge.textContent = "Safe (75%+)"; badge.style.background = "#dcfce7"; badge.style.color = "#166534"; }
  else { badge.textContent = "Below 75%"; badge.style.background = "#fee2e2"; badge.style.color = "#991b1b"; }
}

el("addPresent").onclick = () => { attended++; total++; render(); };
el("addAbsent").onclick = () => { total++; render(); };
el("resetBtn").onclick = () => { attended = 0; total = 0; render(); };
render();
