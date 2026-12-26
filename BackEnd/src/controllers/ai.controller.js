const aiService = require("../services/ai.service");

module.exports.getReview = async (req, res) => {
  const code = req.body.code;

  if (!code) {
    return res.status(400).send("Code is required");
  }

  try {
    const response = await aiService(code);
    res.send(response);
  } catch (err) {
    console.error("AI error:", err.message);

    if (err.status === 503) {
      return res
        .status(503)
        .send("The AI is busy. Please try again in a minute.");
    }

    res.status(500).send("Could not generate the review.");
  }
};
