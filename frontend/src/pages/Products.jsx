import React, { useEffect, useState } from 'react';
import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from '@mui/material';
import api from '../api/axios';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', price: '', gstPercentage: '', hsnSacCode: '' });

    const fetchProducts = () => {
        api.get('/products').then(res => setProducts(res.data));
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSave = async () => {
        await api.post('/products', formData);
        setOpen(false);
        fetchProducts();
    };

    return (
        <Box>
            <Button variant="contained" onClick={() => setOpen(true)} sx={{ mb: 2 }}>Add Product</Button>
            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>GST %</TableCell>
                            <TableCell>HSN/SAC</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map(p => (
                            <TableRow key={p.id}>
                                <TableCell>{p.id}</TableCell>
                                <TableCell>{p.name}</TableCell>
                                <TableCell>₹{p.price}</TableCell>
                                <TableCell>{p.gstPercentage}%</TableCell>
                                <TableCell>{p.hsnSacCode}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add Product</DialogTitle>
                <DialogContent>
                    <TextField fullWidth margin="dense" label="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                    <TextField fullWidth margin="dense" type="number" label="Price" onChange={e => setFormData({...formData, price: e.target.value})} />
                    <TextField fullWidth margin="dense" type="number" label="GST %" onChange={e => setFormData({...formData, gstPercentage: e.target.value})} />
                    <TextField fullWidth margin="dense" label="HSN/SAC Code" onChange={e => setFormData({...formData, hsnSacCode: e.target.value})} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Products;
