package com.gst.invoice_system.dto;

import lombok.Data;

@Data
public class InvoiceItemRequest {
    private Long productId;
    private Integer quantity;
}
