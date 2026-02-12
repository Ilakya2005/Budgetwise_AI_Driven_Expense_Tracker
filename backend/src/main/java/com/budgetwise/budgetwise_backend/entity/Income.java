package com.budgetwise.budgetwise_backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Income {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;
    private String type;
    private LocalDate creditDate;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public Income() {}

    public Long getId() { return id; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public LocalDate getCreditDate() { return creditDate; }
    public void setCreditDate(LocalDate creditDate) { this.creditDate = creditDate; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}


