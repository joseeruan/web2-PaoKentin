package joseRuan.pao.kentin.repository;

import joseRuan.pao.kentin.entity.Batch;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.Timestamp;
import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;

@Repository
public class BatchRepository implements IRepository<Batch, Integer> {

    private final JdbcTemplate jdbcTemplate;

    public BatchRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Batch> batchRowMapper = (rs, rowNum) -> {
        Batch batch = new Batch();
        batch.setId(rs.getInt("id"));
        batch.setBreadId(rs.getInt("bread_id"));
        batch.setStartTime(rs.getTimestamp("start_time").toLocalDateTime());
        Timestamp endTimestamp = rs.getTimestamp("end_time");
        if (endTimestamp != null) {
            batch.setEndTime(endTimestamp.toLocalDateTime());
        }
        return batch;
    };

    @Override
    public Batch save(Batch batch) {
        String sql = "INSERT INTO batch (bread_id, start_time, end_time, quantity) VALUES (?, ?, ?, ?)";
        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setInt(1, batch.getBreadId());
            ps.setTimestamp(2, Timestamp.valueOf(batch.getStartTime()));
            ps.setTimestamp(3, batch.getEndTime() != null ? Timestamp.valueOf(batch.getEndTime()) : null);
            ps.setInt(4, 1);
            return ps;
        }, keyHolder);

        batch.setId(((Number) keyHolder.getKeys().get("ID")).intValue());
        return batch;
    }


    @Override
    public List<Batch> findAll() {
        String sql = "SELECT * FROM batch";
        return jdbcTemplate.query(sql, batchRowMapper);
    }

    @Override
    public Optional<Batch> findById(Integer id) {
        String sql = "SELECT * FROM batch WHERE id = ?";
        return jdbcTemplate.query(sql, batchRowMapper, id).stream().findFirst();
    }

    @Override
    public void deleteById(Integer id) {
        String sql = "DELETE FROM batch WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }

    @Override
    public Batch update(Batch batch) {
        String sql = "UPDATE batch SET bread_id = ?, start_time = ?, end_time = ?, quantity = ? WHERE id = ?";
        jdbcTemplate.update(sql,
                batch.getBreadId(),
                Timestamp.valueOf(batch.getStartTime()),
                batch.getEndTime() != null ? Timestamp.valueOf(batch.getEndTime()) : null,
                1,
                batch.getId());
        return batch;
    }
}
