import { Grid } from '@mui/material';
import HeaderUI from './components/HeaderUI';
import AlertUI from './components/AlertUI';
import SelectorUI from './components/SelectorUI';
import IndicatorUI from './components/IndicatorUI';
import useFetchData from './hooks/useFetchData';
import TableUI from './components/TableUI';
import ChartUI from './components/ChartUI';
import { useState } from 'react';

import './App.css';

function App() {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const { data, loading, error } = useFetchData(selectedOption);

    if (!data) return null

    return (
        <Grid container spacing={5} justifyContent="center" alignItems="center">

            {/* Encabezado */}
            <Grid size={{ xs: 12, md: 12 }}>
                <HeaderUI />
            </Grid>

            {/* Alertas */}
            <Grid container justifyContent="right" size={{ xs: 12, md: 12 }}>
                <AlertUI description="No se preveen lluvias" />
            </Grid>

            {/* Selector */}
            <Grid size={{ xs: 12, md: 3 }}>
                <SelectorUI onOptionSelect={setSelectedOption} />
            </Grid>

            {/* Indicadores */}
            <Grid container size={{ xs: 12, md: 9 }}>
                {loading && (
                    <Grid size={{ xs: 12 }}>
                        <p>Cargando datos...</p>
                    </Grid>
                )}

                {error && (
                    <Grid size={{ xs: 12 }}>
                        <p style={{ color: 'red' }}>Error: {error.message}</p>
                    </Grid>
                )}

                {data && !loading && !error && (
                    <>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <IndicatorUI
                                title='Temperatura (2m)'
                                description={`${data.current.temperature_2m} ${data.current_units.temperature_2m}`}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 3 }}>
                            <IndicatorUI
                                title='Temperatura aparente'
                                description={`${data.current.apparent_temperature} ${data.current_units.apparent_temperature}`}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 3 }}>
                            <IndicatorUI
                                title='Velocidad del viento'
                                description={`${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 3 }}>
                            <IndicatorUI
                                title='Humedad relativa'
                                description={`${data.current.relative_humidity_2m} ${data.current_units.relative_humidity_2m}`}
                            />
                        </Grid>
                    </>
                )}

            </Grid>

            {/* Gráfico */}
            <Grid sx={{ display: { xs: "none", md: "block" } }}> <ChartUI
                key={data?.latitude}
                data={data}
            /> </Grid>
            {/* Tabla */}
            <Grid sx={{ display: { xs: "none", md: "block" } }}><TableUI data={data} /></Grid>
            {/* Información adicional 
            <Grid size={{ xs: 12, md: 12 }}>Elemento: Información adicional</Grid>*/}

        </Grid>
    );
}

export default App;
