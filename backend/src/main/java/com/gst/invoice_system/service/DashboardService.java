package com.gst.invoice_system.service;

import com.gst.invoice_system.dto.DashboardResponse;
import com.gst.invoice_system.model.Invoice;
import com.gst.invoice_system.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final InvoiceRepository invoiceRepository;

    public DashboardResponse getDashboardStats() {
        List<Invoice> invoices = invoiceRepository.findAll();
        
        long totalInvoices = invoices.size();
        double totalSales = 0.0;
        double totalCgst = 0.0;
        double totalSgst = 0.0;
        double totalIgst = 0.0;

        for (Invoice invoice : invoices) {
            totalSales += invoice.getGrandTotal();
            totalCgst += invoice.getTotalCgst();
            totalSgst += invoice.getTotalSgst();
            totalIgst += invoice.getTotalIgst();
        }

        return new DashboardResponse(totalInvoices, totalSales, totalCgst, totalSgst, totalIgst);
    }
}
