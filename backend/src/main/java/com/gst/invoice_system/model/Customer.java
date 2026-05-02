package com.gst.invoice_system.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String gstin;

    @Column(nullable = false)
    private String state;
    
    @Column(nullable = false)
    private String address;
}
