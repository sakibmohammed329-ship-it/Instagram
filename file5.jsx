import { useState } from "react";
import { Pie, Bar, Line } from "react-chartjs-2";
import { Chart as ChartJS, registerables } from "chart.js";
ChartJS.register(...registerables);

export default function AnalyticsDashboard({ analytics, onUpdate }) {
  const [editedAnalytics, setEditedAnalytics] = useState(analytics);

  const handleDemographicsChange = (category, key, value) => {
    const updated = { ...editedAnalytics };
    updated.demographics[category][key] = +value;
    setEditedAnalytics(updated);
  };

  const handleEngagementChange = (key, value) => {
    setEditedAnalytics({
      ...editedAnalytics,
      engagement: { ...editedAnalytics.engagement, [key]: +value },
    });
  };

  const saveChanges = () => {
    onUpdate(editedAnalytics);
  };

  // Data for charts
  const countryData = {
    labels: Object.keys(editedAnalytics.demographics.countries),
    datasets: [
      {
        data: Object.values(editedAnalytics.demographics.countries),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
      },
    ],
  };

  const ageData = {
    labels: Object.keys(editedAnalytics.demographics.age),
    datasets: [
      {
        label: "Age Distribution",
        data: Object.values(editedAnalytics.demographics.age),
        backgroundColor: "#36A2EB",
      },
    ],
  };

  const genderData = {
    labels: Object.keys(editedAnalytics.demographics.gender),
    datasets: [
      {
        data: Object.values(editedAnalytics.demographics.gender),
        backgroundColor: ["#FF6384", "#36A2EB"],
      },
    ],
  };

  const engagementData = {
    labels: ["Likes", "Comments", "Shares", "Saves"],
    datasets: [
      {
        label: "Engagement",
        data: [
          editedAnalytics.engagement.likes,
          editedAnalytics.engagement.comments,
          editedAnalytics.engagement.shares,
          editedAnalytics.engagement.saves,
        ],
        backgroundColor: "#4BC0C0",
      },
    ],
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">Analytics Dashboard</h2>

      {/* Engagement Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Object.entries(editedAnalytics.engagement).map(([key, value]) => (
          <div key={key} className="bg-white p-4 rounded shadow">
            <label className="block text-sm capitalize mb-1">{key}</label>
            <input
              type="number"
              className="p-1 border rounded w-full"
              value={value}
              onChange={(e) => handleEngagementChange(key, e.target.value)}
            />
          </div>
        ))}
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Countries Pie Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Top Countries</h3>
          <div className="h-64">
            <Pie data={countryData} />
          </div>
          {Object.entries(editedAnalytics.demographics.countries).map(
            ([country, percent]) => (
              <div key={country} className="mt-2">
                <label className="block text-sm">{country}</label>
                <input
                  type="number"
                  className="p-1 border rounded w-full"
                  value={percent}
                  onChange={(e) =>
                    handleDemographicsChange("countries", country, e.target.value)
                  }
                />
              </div>
            )
          )}
        </div>

        {/* Age Bar Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Age Distribution</h3>
          <div className="h-64">
            <Bar data={ageData} />
          </div>
          {Object.entries(editedAnalytics.demographics.age).map(
            ([age, percent]) => (
              <div key={age} className="mt-2">
                <label className="block text-sm">{age}</label>
                <input
                  type="number"
                  className="p-1 border rounded w-full"
                  value={percent}
                  onChange={(e) =>
                    handleDemographicsChange("age", age, e.target.value)
                  }
                />
              </div>
            )
          )}
        </div>

        {/* Gender Doughnut Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Gender Split</h3>
          <div className="h-64">
            <Pie data={genderData} />
          </div>
          {Object.entries(editedAnalytics.demographics.gender).map(
            ([gender, percent]) => (
              <div key={gender} className="mt-2">
                <label className="block text-sm">{gender}</label>
                <input
                  type="number"
                  className="p-1 border rounded w-full"
                  value={percent}
                  onChange={(e) =>
                    handleDemographicsChange("gender", gender, e.target.value)
                  }
                />
              </div>
            )
          )}
        </div>
      </div>

      {/* Engagement Bar Chart */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">Engagement Metrics</h3>
        <div className="h-64">
          <Bar data={engagementData} />
        </div>
      </div>

      <button
        onClick={saveChanges}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Save Analytics
      </button>
    </div>
  );
}