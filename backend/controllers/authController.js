exports.loginAdmin = (req, res) => {
  const { email, password } = req.body;

  // Hardcoded admin credentials
  if (email === "sirisha@gmail.com" && password === "sirisha@17") {
    return res.json({
      message: "Login successful",
      token: "admin-token-123"
    });
  }

  return res.status(401).json({ message: "Invalid credentials" });
};