package com.budgetwise.budgetwise_backend.service;

import com.budgetwise.budgetwise_backend.entity.*;
import com.budgetwise.budgetwise_backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final UserRepository userRepository;

    public IncomeService(IncomeRepository incomeRepository,
                         UserRepository userRepository) {
        this.incomeRepository = incomeRepository;
        this.userRepository = userRepository;
    }

    public Income addIncome(Long userId, Income income) {

        User user = userRepository.findById(userId).orElseThrow();
        income.setUser(user);

        return incomeRepository.save(income);
    }

    public List<Income> getIncome(Long userId) {
        return incomeRepository.findByUserId(userId);
    }
}



