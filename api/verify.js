export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const expected = process.env.VERIFICATION_CODE;
  if (!expected || !/^\d{4}$/.test(expected)) {
    return res.status(500).json({ error: "Verification is not configured" });
  }

  const submitted = typeof req.body?.code === "string" ? req.body.code : "";
  const valid = /^\d{4}$/.test(submitted) && submitted === expected;

  return res.status(200).json({ valid });
}
