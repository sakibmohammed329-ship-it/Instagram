import { useState } from "react";

export default function ReelEditor({ reel, onSave }) {
  const [editedReel, setEditedReel] = useState(reel);

  const handleChange = (e, field) => {
    setEditedReel({ ...editedReel, [field]: +e.target.value });
  };

  return (
    <div className="border rounded-lg p-4 mb-4">
      <div className="flex gap-4">
        <img
          src={editedReel.thumbnail}
          alt="Reel"
          className="w-24 h-32 object-cover rounded"
        />
        <div className="flex-1">
          <div className="mb-2">
            <label className="block text-sm">Views</label>
            <input
              type="number"
              className="p-1 border rounded w-full"
              value={editedReel.views}
              onChange={(e) => handleChange(e, "views")}
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm">Likes</label>
            <input
              type="number"
              className="p-1 border rounded w-full"
              value={editedReel.likes}
              onChange={(e) => handleChange(e, "likes")}
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm">Shares</label>
            <input
              type="number"
              className="p-1 border rounded w-full"
              value={editedReel.shares}
              onChange={(e) => handleChange(e, "shares")}
            />
          </div>
          <button
            onClick={() => onSave(editedReel)}
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}