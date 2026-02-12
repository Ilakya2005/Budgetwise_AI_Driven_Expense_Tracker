package com.budgetwise.budgetwise_backend.repository;

import com.budgetwise.budgetwise_backend.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserId(Long userId);

    List<Expense> findByUser_Email(String email);
}
