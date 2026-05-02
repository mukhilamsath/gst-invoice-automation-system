package com.gst.invoice_system.service;

import com.gst.invoice_system.dto.InvoiceItemRequest;
import com.gst.invoice_system.dto.InvoiceRequest;
import com.gst.invoice_system.model.Customer;
import com.gst.invoice_system.model.Invoice;
import com.gst.invoice_system.model.InvoiceItem;
import com.gst.invoice_system.model.Product;
import com.gst.invoice_system.repository.CustomerRepository;
import com.gst.invoice_system.repository.InvoiceRepository;
import com.gst.invoice_system.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;

    private static final String SELLER_STATE = "Maharashtra"; // Can be moved to properties

    @Transactional
    public Invoice createInvoice(InvoiceRequest request) {
        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Invoice invoice = new Invoice();
        invoice.setInvoiceNumber("INV-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        invoice.setInvoiceDate(LocalDate.now());
        invoice.setCustomer(customer);

        List<InvoiceItem> items = new ArrayList<>();
        double subTotal = 0.0;
        double totalCgst = 0.0;
        double totalSgst = 0.0;
        double totalIgst = 0.0;

        boolean isInterState = !customer.getState().equalsIgnoreCase(SELLER_STATE);

        for (InvoiceItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            InvoiceItem item = new InvoiceItem();
            item.setInvoice(invoice);
            item.setProduct(product);
            item.setQuantity(itemRequest.getQuantity());
            item.setUnitPrice(product.getPrice());

            double itemTotalValue = product.getPrice() * itemRequest.getQuantity();
            item.setTotalValue(itemTotalValue);

            double gstAmount = itemTotalValue * (product.getGstPercentage() / 100);

            if (isInterState) {
                item.setIgstAmount(gstAmount);
                item.setCgstAmount(0.0);
                item.setSgstAmount(0.0);
                totalIgst += gstAmount;
            } else {
                item.setIgstAmount(0.0);
                item.setCgstAmount(gstAmount / 2);
                item.setSgstAmount(gstAmount / 2);
                totalCgst += gstAmount / 2;
                totalSgst += gstAmount / 2;
            }

            items.add(item);
            subTotal += itemTotalValue;
        }

        invoice.setItems(items);
        invoice.setSubTotal(subTotal);
        invoice.setTotalCgst(totalCgst);
        invoice.setTotalSgst(totalSgst);
        invoice.setTotalIgst(totalIgst);
        invoice.setGrandTotal(subTotal + totalCgst + totalSgst + totalIgst);

        return invoiceRepository.save(invoice);
    }

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id).orElseThrow(() -> new RuntimeException("Invoice not found"));
    }
}
