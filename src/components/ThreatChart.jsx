import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip
);

export default function ThreatChart() {

  const [values, setValues] = useState([
    14, 16, 8, 13, 14,
    11, 28, 45, 48, 36,
    17, 13, 10, 13, 9,
    15, 18, 42, 15, 11,
    13, 8, 10, 17, 50, 18
  ]);

  useEffect(() => {

    const timer = setInterval(() => {

      setValues((oldValues) => {

        const newValues = [...oldValues];

        const index =
          Math.floor(Math.random() * newValues.length);

        const change =
          Math.floor(Math.random() * 11) - 5;

        newValues[index] = Math.max(
          7,
          Math.min(50, newValues[index] + change)
        );

        return newValues;
      });

    }, 1000);

    return () => clearInterval(timer);

  }, []);


  const data = {
    labels: values.map((_, i) => i + 1),

    datasets: [
      {
        data: values,

        backgroundColor: values.map((value) =>
          value >= 30
            ? "#ff6861"
            : "#235e58"
        ),

        hoverBackgroundColor: "#2bd5c4",

        borderWidth: 0,

        barPercentage: 0.55,

        categoryPercentage: 0.9
      }
    ]
  };


  const options = {

    responsive: true,

    maintainAspectRatio: false,

    animation: {
      duration: 400
    },

    plugins: {
      legend: {
        display: false
      },

      tooltip: {
        enabled: true,

        displayColors: false,

        backgroundColor: "#111927",

        titleColor: "#2bd5c4",

        bodyColor: "#ffffff",

        callbacks: {
          title: (items) =>
            `FILE ${items[0].label}`,

          label: (item) =>
            `Threat activity: ${item.raw}`
        }
      }
    },

    scales: {

      x: {
        display: false
      },

      y: {
        display: false,

        min: 0,

        max: 55
      }
    }
  };

  return (
    <div className="threat-card">

      <div className="threat-header">

        <span className="threat-title">
          THREAT DETECTION INTELLIGENCE
        </span>

        <div className="live-indicator">
          <span />
          LIVE
        </div>

      </div>

      <div className="chart-container">
        <Bar
          data={data}
          options={options}
        />
      </div>

    </div>
  );
}