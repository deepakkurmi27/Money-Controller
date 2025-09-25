package com.example.moneyController_backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;      // "income" or "expense"
    private String category;
    private Double amount;
    private LocalDate date;

}
