package com.example.moneyController_backend.controller;
import com.example.moneyController_backend.model.Transaction;
import com.example.moneyController_backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:5173") // adjust if your frontend runs elsewhere
public class TransactionController {

    @Autowired
    private TransactionRepository repo;

    @GetMapping
    public List<Transaction> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Transaction create(@RequestBody Transaction tx) {
        return repo.save(tx);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
