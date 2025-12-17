import { LineChart } from '@mui/x-charts/LineChart'
import Typography from '@mui/material/Typography'
import { type OpenMeteoResponse } from '../types/DashboardTypes'
import Box from '@mui/material/Box'

interface ChartUIProps {
   data: OpenMeteoResponse
}

export default function ChartUI({ data }: ChartUIProps) {
   const now = new Date()
   const threeDaysLater = new Date(now)
   threeDaysLater.setDate(now.getDate() + 3)

   const step = 5

   const rows = data.hourly.time
      .map((time, i) => ({
         date: new Date(time),
         temp: data.hourly.temperature_2m[i],
         hum: data.hourly.relative_humidity_2m[i],
      }))
      .filter(row => row.date <= threeDaysLater)
      .filter((_, i) => i % step === 0)

   const timeData = rows.map(r => r.date)
   const temperature = rows.map(r => r.temp)
   const humidity = rows.map(r => r.hum)

   return (
      <Box sx={{ width: '100%', minWidth: 400 }}>
         <Typography variant="h5">
            Temperatura y Humedad por hora
         </Typography>

         <LineChart
            height={300}
            series={[
               {
                  data: temperature,
                  label: 'Temperatura (°C)',
                  yAxisId: 'temp',
                  showMark: false,
               },
               {
                  data: humidity,
                  label: 'Humedad (%)',
                  yAxisId: 'hum',
                  showMark: false,
               },
            ]}
            xAxis={[
               {
                  scaleType: 'time',
                  data: timeData,
               },
            ]}
            yAxis={[
               { id: 'temp', label: '°C' },
               { id: 'hum', label: '%' },
            ]}
         />

      </Box>
   )
}
