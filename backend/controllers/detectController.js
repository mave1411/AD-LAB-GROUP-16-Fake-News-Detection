import { detectFakeNews } from "../services/mlService.js";
import { formatResult } from "../utils/formatResponse.js";
import { checkFact } from "../services/factCheckService.js";

export async function detectNews(req, res) {
  try {
    const { article } = req.body;

    // 🔍 Validation
    if (!article || article.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Article is required",
      });
    }

    console.log("📝 Input:", article);

    // 🤖 Step 1: ML Prediction
    const rawResult = await detectFakeNews(article);
    console.log("🤖 ML Result:", rawResult);

    let formatted = formatResult(rawResult);

    // 🌍 Step 2: Google Fact Check
    const fact = await checkFact(article);

    if (fact) {
      console.log("🌍 Fact Check Found:", fact);

      const rating = fact.rating?.toLowerCase();

      // 🔥 Override prediction using Google result
      if (rating) {
        if (rating.includes("false") || rating.includes("fake")) {
          formatted.prediction = "Fake News";
        } else if (rating.includes("true") || rating.includes("real")) {
          formatted.prediction = "Real News";
        }
      }

      // ✅ Use REAL values from service
      formatted.source = fact.source;
      formatted.factUrl = fact.url;
      formatted.factCheck = fact.rating;
      formatted.sources = fact.sources;
formatted.consensus = fact.consensus;
    } else {
      formatted.factCheck = null; // cleaner for frontend
    }

    console.log("✅ Final Output:", formatted);

    res.json({
      success: true,
      ...formatted,
    });

  } catch (error) {
    console.error("❌ Controller Error:", error.message);

    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
}