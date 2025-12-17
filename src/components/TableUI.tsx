import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TablePagination,
} from '@mui/material'
import { useState } from 'react'
import { type OpenMeteoResponse } from '../types/DashboardTypes'

interface TableUIProps {
  data: OpenMeteoResponse
}

export default function TableUI({ data }: TableUIProps) {
  const step = 5

  const rows = data.hourly.time
    .map((time, i) => ({
      date: new Date(time),
      temp: data.hourly.temperature_2m[i],
      hum: data.hourly.relative_humidity_2m[i],
      apparent: data.hourly.apparent_temperature[i],
      wind: data.hourly.wind_speed_10m[i],
    }))
    .filter((_, i) => i % step === 0)

  const [page, setPage] = useState(0)
  const rowsPerPage = 10

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage)
  }

  const visibleRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  )

  return (
    <>
      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
        Datos meteorológicos (cada 5 horas)
      </Typography>

      <Paper>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Día</TableCell>
                <TableCell>Hora</TableCell>
                <TableCell align="right">Temp (°C)</TableCell>
                <TableCell align="right">Humedad (%)</TableCell>
                <TableCell align="right">Sensación (°C)</TableCell>
                <TableCell align="right">Viento</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>
                    {row.date.toLocaleDateString('en-US', {
                      weekday: 'long',
                    })}
                  </TableCell>
                  <TableCell>
                    {row.date.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </TableCell>
                  <TableCell align="right">{row.temp}</TableCell>
                  <TableCell align="right">{row.hum}</TableCell>
                  <TableCell align="right">{row.apparent}</TableCell>
                  <TableCell align="right">{row.wind}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Flechas para ver más */}
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[10]}
        />
      </Paper>
    </>
  )
}
