const SHEET_NAME = "Quiz Submissions";
const ADMIN_PASSWORD_PROPERTY = "ADMIN_PASSWORD";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    if (payload.action === "submitQuiz") return jsonResponse(saveSubmission_(payload.submission));
    if (payload.action === "adminData") return jsonResponse(getAdminData_(payload.password));
    return jsonResponse({ ok: false, message: "Unknown action." });
  } catch (error) {
    return jsonResponse({ ok: false, message: error.message });
  }
}

function doGet() {
  return jsonResponse({ ok: true, message: "Main Character Lab API is running." });
}

function setupSheet() {
  const sheet = getSheet_();
  ensureHeaders_(sheet);
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty(ADMIN_PASSWORD_PROPERTY)) {
    props.setProperty(ADMIN_PASSWORD_PROPERTY, "change-this-password");
  }
}

function saveSubmission_(submission) {
  if (!submission) return { ok: false, message: "Missing submission." };
  const sheet = getSheet_();
  ensureHeaders_(sheet);
  const timestamp = new Date().toISOString();
  sheet.appendRow([
    timestamp,
    submission.userName || "",
    JSON.stringify(submission.selectedAnswers || []),
    submission.personalityResult || "",
    submission.predictedHandbagColor || "",
    Number(submission.confidenceScore || 0),
    submission.deviceType || "",
    Number(submission.completionPercentage || 0),
    Number(submission.totalTimeSeconds || 0),
    JSON.stringify(submission.timeSpentPerQuestion || {}),
    JSON.stringify(submission.colorScores || {}),
    JSON.stringify(submission.traitScores || {}),
    submission.status || "complete"
  ]);
  return { ok: true, timestamp };
}

function getAdminData_(password) {
  const savedPassword = PropertiesService.getScriptProperties().getProperty(ADMIN_PASSWORD_PROPERTY);
  if (!savedPassword || password !== savedPassword) {
    return { ok: false, message: "Invalid admin password." };
  }

  const sheet = getSheet_();
  ensureHeaders_(sheet);
  const values = sheet.getDataRange().getValues();
  const headers = values.shift();
  const submissions = values.filter((row) => row.some(Boolean)).map((row) => rowToSubmission_(headers, row));
  return { ok: true, submissions: submissions.reverse(), analytics: buildAnalytics_(submissions) };
}

function rowToSubmission_(headers, row) {
  const item = {};
  headers.forEach((header, index) => item[header] = row[index]);
  return {
    timestamp: item.timestamp,
    userName: item.userName,
    selectedAnswers: parseJson_(item.selectedAnswers, []),
    personalityResult: item.personalityResult,
    predictedHandbagColor: item.predictedHandbagColor,
    confidenceScore: Number(item.confidenceScore || 0),
    deviceType: item.deviceType,
    completionPercentage: Number(item.completionPercentage || 0),
    totalTimeSeconds: Number(item.totalTimeSeconds || 0),
    timeSpentPerQuestion: parseJson_(item.timeSpentPerQuestion, {}),
    colorScores: parseJson_(item.colorScores, {}),
    traitScores: parseJson_(item.traitScores, {}),
    status: item.status || "complete"
  };
}

function buildAnalytics_(submissions) {
  const colorCounts = {};
  const resultCounts = {};
  const choiceCounts = {};
  submissions.forEach((submission) => {
    colorCounts[submission.predictedHandbagColor] = (colorCounts[submission.predictedHandbagColor] || 0) + 1;
    resultCounts[submission.personalityResult] = (resultCounts[submission.personalityResult] || 0) + 1;
    (submission.selectedAnswers || []).forEach((answer) => {
      const key = answer.question + ": " + answer.label;
      choiceCounts[key] = (choiceCounts[key] || 0) + 1;
    });
  });
  return { colorCounts, resultCounts, choiceCounts };
}

function getSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
}

function ensureHeaders_(sheet) {
  const headers = [
    "timestamp",
    "userName",
    "selectedAnswers",
    "personalityResult",
    "predictedHandbagColor",
    "confidenceScore",
    "deviceType",
    "completionPercentage",
    "totalTimeSeconds",
    "timeSpentPerQuestion",
    "colorScores",
    "traitScores",
    "status"
  ];
  const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  if (current.join("") !== headers.join("")) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
}

function parseJson_(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
