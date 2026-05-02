package com.gst.invoice_system.service;

import com.gst.invoice_system.model.Invoice;
import com.gst.invoice_system.model.InvoiceItem;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.UnitValue;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class PdfService {

    public byte[] generateInvoicePdf(Invoice invoice) {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(baos);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);

        // Header
        document.add(new Paragraph("GST INVOICE")
                .setBold().setFontSize(20));
        document.add(new Paragraph("Invoice Number: " + invoice.getInvoiceNumber()));
        document.add(new Paragraph("Date: " + invoice.getInvoiceDate().toString()));
        document.add(new Paragraph("\n"));

        // Customer Details
        document.add(new Paragraph("Billed To:").setBold());
        document.add(new Paragraph("Name: " + invoice.getCustomer().getName()));
        document.add(new Paragraph("GSTIN: " + invoice.getCustomer().getGstin()));
        document.add(new Paragraph("State: " + invoice.getCustomer().getState()));
        document.add(new Paragraph("Address: " + invoice.getCustomer().getAddress()));
        document.add(new Paragraph("\n"));

        // Items Table
        Table table = new Table(UnitValue.createPercentArray(new float[]{3, 1, 1, 1, 1, 1, 1}));
        table.setWidth(UnitValue.createPercentValue(100));

        table.addHeaderCell("Product");
        table.addHeaderCell("Qty");
        table.addHeaderCell("Price");
        table.addHeaderCell("Total");
        table.addHeaderCell("CGST");
        table.addHeaderCell("SGST");
        table.addHeaderCell("IGST");

        for (InvoiceItem item : invoice.getItems()) {
            table.addCell(item.getProduct().getName());
            table.addCell(String.valueOf(item.getQuantity()));
            table.addCell(String.valueOf(item.getUnitPrice()));
            table.addCell(String.valueOf(item.getTotalValue()));
            table.addCell(String.valueOf(item.getCgstAmount()));
            table.addCell(String.valueOf(item.getSgstAmount()));
            table.addCell(String.valueOf(item.getIgstAmount()));
        }

        document.add(table);
        document.add(new Paragraph("\n"));

        // Totals
        document.add(new Paragraph("Sub Total: " + invoice.getSubTotal()));
        document.add(new Paragraph("Total CGST: " + invoice.getTotalCgst()));
        document.add(new Paragraph("Total SGST: " + invoice.getTotalSgst()));
        document.add(new Paragraph("Total IGST: " + invoice.getTotalIgst()));
        document.add(new Paragraph("Grand Total: " + invoice.getGrandTotal()).setBold());

        document.close();
        return baos.toByteArray();
    }
}
