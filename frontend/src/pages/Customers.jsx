import React, { useEffect, useState } from 'react';
import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from '@mui/material';
import api from '../api/axios';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', gstin: '', state: '', address: '' });

    const fetchCustomers = () => {
        api.get('/customers').then(res => setCustomers(res.data));
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleSave = async () => {
        await api.post('/customers', formData);
        setOpen(false);
        fetchCustomers();
    };

    return (
        <Box>
            <Button variant="contained" onClick={() => setOpen(true)} sx={{ mb: 2 }}>Add Customer</Button>
            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>GSTIN</TableCell>
                            <TableCell>State</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {customers.map(c => (
                            <TableRow key={c.id}>
                                <TableCell>{c.id}</TableCell>
                                <TableCell>{c.name}</TableCell>
                                <TableCell>{c.gstin}</TableCell>
                                <TableCell>{c.state}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add Customer</DialogTitle>
                <DialogContent>
                    <TextField fullWidth margin="dense" label="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                    <TextField fullWidth margin="dense" label="GSTIN" onChange={e => setFormData({...formData, gstin: e.target.value})} />
                    <TextField fullWidth margin="dense" label="State" onChange={e => setFormData({...formData, state: e.target.value})} />
                    <TextField fullWidth margin="dense" label="Address" onChange={e => setFormData({...formData, address: e.target.value})} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Customers;
