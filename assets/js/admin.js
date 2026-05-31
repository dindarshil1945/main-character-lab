(function () {
  const state = { password: "", submissions: [], charts: [] };
  const els = {
    login: document.getElementById("adminLogin"),
    dashboard: document.getElementById("adminDashboard"),
    form: document.getElementById("adminLoginForm"),
    password: document.getElementById("adminPassword"),
    status: document.getElementById("adminLoginStatus"),
    refresh: document.getElementById("refreshAdmin"),
    exportCsv: document.getElementById("exportCsv"),
    search: document.getElementById("searchInput"),
    colorFilter: document.getElementById("colorFilter"),
    rows: document.getElementById("submissionRows"),
    metricTotal: document.getElementById("metricTotal"),
    metricCompletion: document.getElementById("metricCompletion"),
    metricConfidence: document.getElementById("metricConfidence"),
    metricTopColor: document.getElementById("metricTopColor"),
    popularChoices: document.getElementById("popularChoices")
  };

  function countBy(items, key) {
    return items.reduce((map, item) => {
      const value = item[key] || "Unknown";
      map[value] = (map[value] || 0) + 1;
      return map;
    }, {});
  }

  function average(items, key) {
    if (!items.length) return 0;
    return Math.round(items.reduce((sum, item) => sum + Number(item[key] || 0), 0) / items.length);
  }

  async function loadAdminData() {
    els.status.textContent = "Loading dashboard...";
    const response = await window.API.getAdminData(state.password);
    if (!response.ok) {
      els.status.textContent = response.message || "Unable to unlock dashboard.";
      return;
    }
    state.submissions = response.submissions || [];
    els.login.classList.add("d-none");
    els.dashboard.classList.remove("d-none");
    sessionStorage.setItem(window.APP_CONFIG.adminSessionKey, state.password);
    renderDashboard();
    els.status.textContent = "";
  }

  function renderDashboard() {
  const scrollY = window.scrollY;

  const colors = countBy(state.submissions, "predictedHandbagColor");

  const topColor =
    Object.entries(colors)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || "-";

  els.metricTotal.textContent =
    state.submissions.length;

  els.metricCompletion.textContent =
    `${average(state.submissions, "completionPercentage")}%`;

  els.metricConfidence.textContent =
    `${average(state.submissions, "confidenceScore")}%`;

  els.metricTopColor.textContent =
    topColor;

  renderCharts();
  renderPopularChoices();
  renderRows();

  requestAnimationFrame(() => {
    window.scrollTo(0, scrollY);
  });
}

  function chart(canvasId, type, labels, data, colors) {
    const existing = state.charts.find((item) => item.canvasId === canvasId);
    existing?.chart.destroy();
    const created = new Chart(document.getElementById(canvasId), {
      type,
      data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0 }] },
      options: { plugins: { legend: { position: "bottom" } }, responsive: true, maintainAspectRatio: false }
    });
    state.charts = state.charts.filter((item) => item.canvasId !== canvasId).concat({ canvasId, chart: created });
  }

  function renderCharts() {
    const colorCounts = countBy(state.submissions, "predictedHandbagColor");
    chart("colorChart", "doughnut", Object.keys(colorCounts), Object.values(colorCounts), ["#141414", "#c9a27e", "#f6efe8", "#f2a7bf", "#7a5138"]);
    const resultCounts = countBy(state.submissions, "personalityResult");
    chart("resultChart", "bar", Object.keys(resultCounts), Object.values(resultCounts), ["#111111", "#d7b89c", "#f3c6d2", "#b9825a", "#efe7db", "#6f6b67"]);
  }

  function renderPopularChoices() {
    const choiceCounts = {};
    state.submissions.forEach((submission) => {
      (submission.selectedAnswers || []).forEach((answer) => {
        const key = `${answer.question}: ${answer.label}`;
        choiceCounts[key] = (choiceCounts[key] || 0) + 1;
      });
    });
    els.popularChoices.innerHTML = Object.entries(choiceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([label, count]) => `<div><span>${label}</span><strong>${count}</strong></div>`)
      .join("") || "<p>No choices yet.</p>";
  }

  function filteredSubmissions() {
    const query = els.search.value.trim().toLowerCase();
    const color = els.colorFilter.value;
    return state.submissions.filter((submission) => {
      const matchesColor = !color || submission.predictedHandbagColor === color;
      const haystack = [submission.userName, submission.personalityResult, submission.predictedHandbagColor, submission.deviceType].join(" ").toLowerCase();
      return matchesColor && (!query || haystack.includes(query));
    });
  }

  function renderRows() {
    els.rows.innerHTML = filteredSubmissions().map((submission) => {
      const answers = (submission.selectedAnswers || []).map((answer) => `${answer.question} -> ${answer.label} (${answer.timeSpentSeconds || 0}s)`).join("\n");
      return `
        <tr>
          <td>${new Date(submission.timestamp).toLocaleString()}</td>
          <td>${submission.userName || "-"}</td>
          <td>${submission.personalityResult}</td>
          <td>${submission.predictedHandbagColor}</td>
          <td>${submission.confidenceScore}%</td>
          <td>${submission.deviceType}</td>
          <td>${submission.status || "complete"}</td>
          <td>${submission.completionPercentage}%</td>
          <td><button class="mini-button" title="${answers.replaceAll('"', "&quot;")}">View</button></td>
        </tr>
      `;
    }).join("") || `<tr><td colspan="9">No matching submissions.</td></tr>`;
  }

  function exportCsv() {
    const headers = ["timestamp", "userName", "personalityResult", "predictedHandbagColor", "confidenceScore", "deviceType", "status", "completionPercentage", "totalTimeSeconds", "selectedAnswers"];
    const rows = filteredSubmissions().map((submission) => headers.map((header) => {
      const value = header === "selectedAnswers" ? JSON.stringify(submission.selectedAnswers || []) : submission[header];
      return `"${String(value ?? "").replaceAll('"', '""')}"`;
    }).join(","));
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aesthetic-quiz-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    state.password = els.password.value;
    loadAdminData();
  });
  els.refresh.addEventListener("click", loadAdminData);
  els.exportCsv.addEventListener("click", exportCsv);
  els.search.addEventListener("input", renderRows);
  els.colorFilter.addEventListener("change", renderRows);

  const savedPassword = sessionStorage.getItem(window.APP_CONFIG.adminSessionKey);
  if (savedPassword) {
    state.password = savedPassword;
    loadAdminData();
  }
})();
