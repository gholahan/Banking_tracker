import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";

const PieChart = ({ series, labels, height = 300 }) => {
  const [mounted, setMounted] = useState(false);

  // Only render the chart after the component mounts
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // prevents SSR/hydration errors

  const options = {
    chart: { type: "pie" },
    labels,
    colors: ["#EF4444", "#FBBF24", "#10B981"], 
    legend: { position: "bottom" },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${val.toFixed(0)}%`, // shows percentages
    },
    responsive: [
      { breakpoint: 480, options: { chart: { height: 220 } } },
    ],
  };

  return (
    <ReactApexChart
      type="pie"
      series={series}
      options={options}
      height={height}
    />
  );
};

export default PieChart;
