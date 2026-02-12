package com.budgetwise.budgetwise_backend.controller;

import com.budgetwise.budgetwise_backend.entity.Expense;
import com.budgetwise.budgetwise_backend.entity.User;
import com.budgetwise.budgetwise_backend.repository.ExpenseRepository;
import com.budgetwise.budgetwise_backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin
public class ExpenseController {

    @Autowired
    private ExpenseRepository expenseRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Get expenses by user
    @GetMapping("/user/{userId}")
    public List<Expense> getExpenses(@PathVariable Long userId) {
        return expenseRepository.findByUserId(userId);
    }

    // ✅ Add expense
    @PostMapping("/user/{userId}")
    public Expense addExpense(@PathVariable Long userId,
                              @RequestBody Expense expense) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        expense.setUser(user);
        return expenseRepository.save(expense);
    }

    // ✅ Update expense
    @PutMapping("/{id}")
    public Expense updateExpense(@PathVariable Long id,
                                 @RequestBody Expense updatedExpense) {

        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        expense.setTitle(updatedExpense.getTitle());
        expense.setAmount(updatedExpense.getAmount());
        expense.setCategory(updatedExpense.getCategory());
        expense.setDate(updatedExpense.getDate());

        return expenseRepository.save(expense);
    }

    // ✅ Delete expense
    @DeleteMapping("/{id}")
    public String deleteExpense(@PathVariable Long id) {
        expenseRepository.deleteById(id);
        return "Expense deleted successfully";
    }
}
