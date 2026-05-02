import React, { useEffect, useState } from 'react';
import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, MenuItem, Select, FormControl, InputLabel, Typography } from '@mui/material';
import api from '../api/axios';

const Invoices = () => {
    const [invoices, setInvoices] = useState([]);
    const [open, setOpen] = useState(false);
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [invoiceItems, setInvoiceItems] = useState([{ productId: '', quantity: 1 }]);

    const fetchInvoices = () => api.get('/invoices').then(res => setInvoices(res.data));
    const fetchCustomers = () => api.get('/customers').then(res => setCustomers(res.data));
    const fetchProducts = () => api.get('/products').then(res => setProducts(res.data));

    useEffect(() => {
        fetchInvoices();
        fetchCustomers();
        fetchProducts();
    }, []);

    const handleAddItem = () => setInvoiceItems([...invoiceItems, { productId: '', quantity: 1 }]);

    const handleItemChange = (index, field, value) => {
        const newItems = [...invoiceItems];
        newItems[index][field] = value;
        setInvoiceItems(newItems);
    };

    const handleCreate = async () => {
        await api.post('/invoices', { customerId: selectedCustomer, items: invoiceItems });
        setOpen(false);
        fetchInvoices();
    };

    const downloadPdf = async (id, number) => {
        const res = await api.get(`/pdf/invoice/${id}`, { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `invoice_${number}.pdf`);
        document.body.appendChild(link);
        link.click();
    };

    return (
        <Box>
            <Button variant="contained" onClick={() => setOpen(true)} sx={{ mb: 2 }}>Create Invoice</Button>
            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Invoice #</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Customer</TableCell>
                            <TableCell>Total (Inc GST)</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {invoices.map(inv => (
                            <TableRow key={inv.id}>
                                <TableCell>{inv.invoiceNumber}</TableCell>
                                <TableCell>{inv.invoiceDate}</TableCell>
                                <TableCell>{inv.customer.name}</TableCell>
                                <TableCell>₹{inv.grandTotal.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Button size="small" variant="outlined" onClick={() => downloadPdf(inv.id, inv.invoiceNumber)}>Download PDF</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>Create Invoice</DialogTitle>
                <DialogContent>
                    <FormControl fullWidth margin="dense">
                        <InputLabel>Customer</InputLabel>
                        <Select value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)} label="Customer">
                            {customers.map(c => <MenuItem key={c.id} value={c.id}>{c.name} ({c.state})</MenuItem>)}
                        </Select>
                    </FormControl>

                    <Typography variant="h6" sx={{ mt: 2 }}>Items</Typography>
                    {invoiceItems.map((item, index) => (
                        <Box key={index} display="flex" gap={2} mt={1}>
                            <FormControl flex={1} style={{ minWidth: 200 }}>
                                <InputLabel>Product</InputLabel>
                                <Select value={item.productId} onChange={e => handleItemChange(index, 'productId', e.target.value)} label="Product">
                                    {products.map(p => <MenuItem key={p.id} value={p.id}>{p.name} - ₹{p.price}</MenuItem>)}
                                </Select>
                            </FormControl>
                            <FormControl style={{ minWidth: 100 }}>
                                <InputLabel>Qty</InputLabel>
                                <Select value={item.quantity} onChange={e => handleItemChange(index, 'quantity', e.target.value)} label="Qty">
                                    {[1, 2, 3, 4, 5, 10, 20].map(q => <MenuItem key={q} value={q}>{q}</MenuItem>)}
                                </Select>
                            </FormControl>
                        </Box>
                    ))}
                    <Button onClick={handleAddItem} sx={{ mt: 1 }}>+ Add Item</Button>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleCreate} variant="contained" disabled={!selectedCustomer || !invoiceItems[0].productId}>Create & Generate PDF</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Invoices;
