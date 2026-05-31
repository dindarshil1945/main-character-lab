(function () {
  async function callApi(payload) {
    const url = window.APP_CONFIG.apiUrl;
    if (!url || url.includes("PASTE_YOUR")) {
      return { ok: false, offline: true, message: "Apps Script URL is not configured yet." };
    }

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      return await response.json();
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }

  function saveSubmission(submission) {
    return callApi({ action: "submitQuiz", submission });
  }

  function getAdminData(password) {
    return callApi({ action: "adminData", password });
  }

  window.API = { callApi, saveSubmission, getAdminData };
})();
