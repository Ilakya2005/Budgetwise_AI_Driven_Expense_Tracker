package com.budgetwise.budgetwise_backend.controller;

import com.budgetwise.budgetwise_backend.entity.Income;
import com.budgetwise.budgetwise_backend.service.IncomeService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/income")
@CrossOrigin
public class IncomeController {

    private final IncomeService service;

    public IncomeController(IncomeService service) {
        this.service = service;
    }

    @PostMapping("/{userId}")
    public Income addIncome(@PathVariable Long userId,
                            @RequestBody Income income) {
        return service.addIncome(userId, income);
    }

    @GetMapping("/{userId}")
    public List<Income> getIncome(@PathVariable Long userId) {
        return service.getIncome(userId);
    }
}
