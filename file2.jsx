import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { faker } from "@faker-js/faker";

export default function SearchBar() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (username.trim()) {
      // Generate fake data & navigate to profile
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
      localStorage.setItem(`profile_${username}`, JSON.stringify(fakeProfile));
      navigate(`/profile/${username}`);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4">Instagram Fake Editor</h1>
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter Instagram username"
          className="flex-1 p-2 border rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </form>
    </div>
  );
}