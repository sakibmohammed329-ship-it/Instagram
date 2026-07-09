import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function ProfileEditor() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem(`profile_${username}`);
    if (savedProfile) setProfile(JSON.parse(savedProfile));
  }, [username]);

  const handleSave = () => {
    localStorage.setItem(`profile_${username}`, JSON.stringify(profile));
    setEditMode(false);
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Profile Picture */}
        <div className="flex flex-col items-center">
          <img
            src={profile.dp}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover mb-2"
          />
          {editMode && (
            <input
              type="text"
              placeholder="New DP URL"
              className="p-2 border rounded w-full"
              onChange={(e) => setProfile({ ...profile, dp: e.target.value })}
            />
          )}
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-2xl font-bold">{profile.username}</h2>
            {editMode ? (
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-3 py-1 rounded text-sm"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setEditMode(true)}
                className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
              >
                Edit Profile
              </button>
            )}
          </div>

          {editMode ? (
            <>
              <textarea
                className="w-full p-2 border rounded mb-2"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              />
              <div className="flex gap-4 mb-4">
                <div>
                  <label className="block text-sm">Followers</label>
                  <input
                    type="number"
                    className="p-1 border rounded w-20"
                    value={profile.followers}
                    onChange={(e) =>
                      setProfile({ ...profile, followers: +e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm">Following</label>
                  <input
                    type="number"
                    className="p-1 border rounded w-20"
                    value={profile.following}
                    onChange={(e) =>
                      setProfile({ ...profile, following: +e.target.value })
                    }
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="mb-2">{profile.bio}</p>
              <div className="flex gap-4 mb-4">
                <span>{profile.followers} followers</span>
                <span>{profile.following} following</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-4">Posts</h3>
        <div className="grid grid-cols-3 gap-2">
          {profile.posts.map((post) => (
            <img
              key={post.id}
              src={post.thumbnail}
              alt="Post"
              className="aspect-square object-cover rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}