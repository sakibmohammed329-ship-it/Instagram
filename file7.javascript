const express = require("express");
const cors = require("cors");
const { faker } = require("@faker-js/faker");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory "database" (replace with MongoDB later)
let profiles = {};

// Generate fake profile
app.get("/api/profile/:username", (req, res) => {
  const { username } = req.params;

  if (profiles[username]) {
    return res.json(profiles[username]);
  }

  // Generate new fake profile
  const fakeProfile = {
    username,
    dp: faker.image.avatar(),
    bio: faker.lorem.sentence(),
    followers: faker.datatype.number({ min: 1000, max: 1000000 }),
    following: faker.datatype.number({ min: 500, max: 50000 }),
    posts: Array.from({ length: 12 }, () => ({
      id: faker.datatype.uuid(),
      thumbnail: faker.image.city(),
      likes: faker.datatype.number({ min: 100, max: 10000 }),
      comments: faker.datatype.number({ min: 10, max: 500 }),
    })),
    reels: Array.from({ length: 5 }, () => ({
      id: faker.datatype.uuid(),
      thumbnail: faker.image.people(),
      views: faker.datatype.number({ min: 1000, max: 1000000 }),
      likes: faker.datatype.number({ min: 100, max: 50000 }),
      shares: faker.datatype.number({ min: 10, max: 5000 }),
    })),
    analytics: {
      engagement: {
        likes: faker.datatype.number({ min: 1000, max: 50000 }),
        comments: faker.datatype.number({ min: 100, max: 5000 }),
        shares: faker.datatype.number({ min: 50, max: 2000 }),
        saves: faker.datatype.number({ min: 50, max: 1000 }),
      },
      demographics: {
        countries: {
          India: faker.datatype.number({ min: 20, max: 50 }),
          USA: faker.datatype.number({ min: 10, max: 30 }),
          UK: faker.datatype.number({ min: 5, max: 20 }),
          Others: faker.datatype.number({ min: 10, max: 30 }),
        },
        age: {
          "13-17": faker.datatype.number({ min: 5, max: 20 }),
          "18-24": faker.datatype.number({ min: 20, max: 40 }),
          "25-34": faker.datatype.number({ min: 20, max: 35 }),
          "35+": faker.datatype.number({ min: 5, max: 20 }),
        },
        gender: {
          Male: faker.datatype.number({ min: 40, max: 60 }),
          Female: faker.datatype.number({ min: 40, max: 60 }),
        },
      },
    },
  };

  profiles[username] = fakeProfile;
  res.json(fakeProfile);
});

// Update profile
app.post("/api/profile/:username", (req, res) => {
  const { username } = req.params;
  const updatedProfile = req.body;
  profiles[username] = updatedProfile;
  res.json({ success: true });
});

// Get analytics
app.get("/api/analytics/:username", (req, res) => {
  const { username } = req.params;
  if (profiles[username]) {
    res.json(profiles[username].analytics);
  } else {
    res.status(404).json({ error: "Profile not found" });
  }
});

// Update analytics
app.post("/api/analytics/:username", (req, res) => {
  const { username } = req.params;
  const updatedAnalytics = req.body;
  if (profiles[username]) {
    profiles[username].analytics = updatedAnalytics;
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Profile not found" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});