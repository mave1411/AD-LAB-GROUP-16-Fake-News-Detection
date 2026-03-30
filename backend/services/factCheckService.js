export async function checkFact(query) {
  try {
    const url = `https://factchecktools.googleapis.com/v1alpha1/claims:search?query=${encodeURIComponent(query)}&key=${process.env.GOOGLE_FACTCHECK_API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.claims || data.claims.length === 0) {
      return null;
    }

    const claims = data.claims.slice(0, 3);

    let sources = [];
    let fakeCount = 0;
    let realCount = 0;
    let selectedReview = null;

    claims.forEach(claim => {
      const review = claim.claimReview?.[0];
      if (!review) return;

      const rating = review.textualRating?.toLowerCase();
     
      if (review.publisher?.name) {
        sources.push(review.publisher.name);
      } 
      if (rating?.includes("false") || rating?.includes("fake")) {
        fakeCount++;
      } else if (rating?.includes("true") || rating?.includes("real")) {
        realCount++;
      }
      if (!selectedReview) {
        selectedReview = review;
      }
    });

    sources = [...new Set(sources)];
    const total = fakeCount + realCount;
    const consensus = total > 0
      ? Math.round((fakeCount / total) * 100)
      : 0;

    return {
      text: claims[0]?.text,
      rating: selectedReview?.textualRating || "Unknown",
      source: selectedReview?.publisher?.name || "Unknown",
      url: selectedReview?.url || null,
      sources,        
      consensus       
    };

  } catch (err) {
    console.error("FactCheck Error:", err);
    return null;
  }
}