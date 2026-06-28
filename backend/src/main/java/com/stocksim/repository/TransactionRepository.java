package com.stocksim.repository;

import com.stocksim.entity.Transaction;
import com.stocksim.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByUserOrderByTimestampDesc(User user);
    List<Transaction> findTop5ByUserOrderByTimestampDesc(User user);
}
