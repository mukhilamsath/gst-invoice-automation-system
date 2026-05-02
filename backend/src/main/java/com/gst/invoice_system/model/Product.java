package com.gst.invoice_system.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Double price;

    @Column(name = "gst_percentage", nullable = false)
    private Double gstPercentage;

    @Column(name = "hsn_sac_code", nullable = false)
    private String hsnSacCode;
}
