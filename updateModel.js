loginAttempts: {
  type: Number,
  default: 0,
},
lockUntil: Date,

userSchema.virtual("isLocked").get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

if (user.isLocked) {
  return res.status(423).json({ message: "Account locked. Try later." });
}

if (!isMatch) {
  user.loginAttempts += 1;

  if (user.loginAttempts >= 5) {
    user.lockUntil = Date.now() + 15 * 60 * 1000; // 15 min lock
  }

  await user.save();

  return res.status(400).json({ message: "Invalid credentials" });
}


user.loginAttempts = 0;
user.lockUntil = undefined;
await user.save();