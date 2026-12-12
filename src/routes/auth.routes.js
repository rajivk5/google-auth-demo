
const express = require("express");
const passport = require("passport");

const router = express.Router();

// 1. Start Google authentication
router.get( "/google", passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// 2. Google authentication callback
router.get( "/google/callback", passport.authenticate("google", { failureRedirect: "/auth/failed", }), (req, res) => {
    res.json({
      message: "Google login successful",
      user: req.user,
    });
  }
);

// 3. Authentication failure
router.get("/failed", (req, res) => {
  res.status(401).json({
    message: "Google authentication failed",
  });
});

// 4. Get logged-in user
router.get("/profile", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  res.json({
    message: "User profile fetched successfully",
    user: req.user,
  });
});

// 5. Logout
router.get("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      res.clearCookie("connect.sid");

      res.json({
        message: "Logout successful",
      });
    });
  });
});

module.exports = router;
