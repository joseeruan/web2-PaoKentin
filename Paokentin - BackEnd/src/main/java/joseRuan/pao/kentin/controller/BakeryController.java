package joseRuan.pao.kentin.controller;


import joseRuan.pao.kentin.entity.Batch;
import joseRuan.pao.kentin.entity.Bread;
import joseRuan.pao.kentin.repository.IRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/bakery")
public class BakeryController {

    private final IRepository<Bread, Integer> breadRepository;
    private final IRepository<Batch, Integer> batchRepository;

    public BakeryController(IRepository<Bread, Integer> breadRepository, IRepository<Batch, Integer> batchRepository) {
        this.breadRepository = breadRepository;
        this.batchRepository = batchRepository;
    }

    @GetMapping("/breads")
    public List<Bread> getAllBreads() {
        return breadRepository.findAll();
    }

    @GetMapping("/breads/{id}")
    public Optional<Bread> getBreadById(@PathVariable Integer id) {
        return breadRepository.findById(id);
    }

    @PostMapping("/breads")
    public void addBread(@RequestBody Bread bread) {
        breadRepository.save(bread);
    }

    @DeleteMapping("/breads/{id}")
    public void deleteBread(@PathVariable Integer id) {
        breadRepository.deleteById(id);
    }

    @GetMapping("/batches")
    public List<Batch> getAllBatches() {
        return batchRepository.findAll();
    }

    @GetMapping("/batches/{id}")
    public Optional<Batch> getBatchById(@PathVariable Integer id) {
        return batchRepository.findById(id);
    }

    @PostMapping("/batches")
    public void addBatch(@RequestBody Batch batch) {
        Optional<Bread> optionalBread = breadRepository.findById(batch.getBreadId());
        if (optionalBread.isPresent()) {
            Bread bread = optionalBread.get();

            if (batch.getStartTime() == null) {
                batch.setStartTime(LocalDateTime.now());
            }

            batch.setEndTime(batch.getStartTime().plusMinutes(bread.getPreparationTime()));

            batchRepository.save(batch);
        } else {
            throw new RuntimeException("Bread not found with id: " + batch.getBreadId());
        }
    }


    @DeleteMapping("/batches/{id}")
    public void deleteBatch(@PathVariable Integer id) {
        batchRepository.deleteById(id);
    }

}
