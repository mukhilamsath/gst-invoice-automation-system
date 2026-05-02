package com.gst.invoice_system.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardResponse {
    private Long totalInvoices;
    private Double totalSales;
    private Double totalCgst;
    private Double totalSgst;
    private Double totalIgst;
}
