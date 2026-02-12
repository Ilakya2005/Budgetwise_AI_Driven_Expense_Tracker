package com.budgetwise.budgetwise_backend.controller;

import com.budgetwise.budgetwise_backend.entity.Expense;
import com.budgetwise.budgetwise_backend.repository.ExpenseRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin
public class DashboardController {

    @Autowired
    private ExpenseRepository expenseRepository;

    // ⭐ Get all expenses for logged user
    @GetMapping("/expenses")
    public List<Expense> getUserExpenses(@RequestParam String email) {
        return expenseRepository.findByUser_Email(email);
    }
}
