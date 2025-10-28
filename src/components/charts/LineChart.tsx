import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

interface LineChartProps {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    borderColor?: string
    backgroundColor?: string
  }[]
}

export default function LineChart({ labels, datasets }: LineChartProps) {
  return (
    <Line
      data={{
        labels,
        datasets: datasets.map((dataset) => ({
          ...dataset,
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 0,
        })),
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: '#f3f4f6',
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255,255,255,0.05)',
            },
            ticks: {
              color: 'rgba(255,255,255,0.6)',
            },
          },
          y: {
            grid: {
              color: 'rgba(255,255,255,0.08)',
            },
            ticks: {
              color: 'rgba(255,255,255,0.6)',
            },
          },
        },
      }}
    />
  )
}
