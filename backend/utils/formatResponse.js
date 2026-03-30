export function formatResult(result) {
  if (!result) {
    return {
      prediction: "Unknown",
      confidence: "0%",
    };
  }

  const score = result.score;
  const label = result.label?.toLowerCase();

  let prediction;

  // 🧠 Handle uncertainty
  if (score < 0.6) {
    prediction = "Uncertain";
  } else {
    // 🔥 Handle multiple label formats safely
    if (
      label.includes("real") ||
      label.includes("true") ||
      label === "label_1"
    ) {
      prediction = "Real News";
    } else if (
      label.includes("fake") ||
      label.includes("false") ||
      label === "label_0"
    ) {
      prediction = "Fake News";
    } else {
      prediction = "Uncertain";
    }
  }

  const confidence = (score * 100).toFixed(2) + "%";

  return {
    prediction,
    confidence,
  };
}