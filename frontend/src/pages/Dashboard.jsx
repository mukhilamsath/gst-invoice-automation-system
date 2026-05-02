import React, { useEffect, useState } from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../api/axios';

const Dashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        api.get('/dashboard/stats').then(res => setStats(res.data));
    }, []);

    if (!stats) return <Typography>Loading...</Typography>;

    const data = [
        { name: 'CGST', amount: stats.totalCgst },
        { name: 'SGST', amount: stats.totalSgst },
        { name: 'IGST', amount: stats.totalIgst },
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>Dashboard</Typography>
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography color="textSecondary">Total Invoices</Typography>
                        <Typography variant="h5">{stats.totalInvoices}</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography color="textSecondary">Total Sales (Inc GST)</Typography>
                        <Typography variant="h5">₹{stats.totalSales.toFixed(2)}</Typography>
                    </Paper>
                </Grid>
            </Grid>
            
            <Paper sx={{ p: 3, height: 400 }}>
                <Typography variant="h6" gutterBottom>GST Collection Breakdown</Typography>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="amount" fill="#1976d2" />
                    </BarChart>
                </ResponsiveContainer>
            </Paper>
        </Box>
    );
};

export default Dashboard;
