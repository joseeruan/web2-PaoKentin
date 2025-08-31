package joseRuan.pao.kentin.repository;

import joseRuan.pao.kentin.entity.Bread;

import java.util.List;
import java.util.Optional;

public interface IRepository<T, ID> {

    T save(T entity);

    List<T> findAll();

    Optional<T> findById(ID id);

    void deleteById(ID id);

    T update(T key);
}
