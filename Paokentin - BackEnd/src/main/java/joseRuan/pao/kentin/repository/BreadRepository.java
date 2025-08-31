package joseRuan.pao.kentin.repository;

import joseRuan.pao.kentin.entity.Bread;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;

@Repository
public class BreadRepository implements IRepository<Bread, Integer> {

    private final JdbcTemplate jdbcTemplate;

    public BreadRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Bread> breadRowMapper = (rs, rowNum) -> {
        Bread bread = new Bread();
        bread.setId(rs.getInt("id"));
        bread.setName(rs.getString("name"));
        bread.setDescription(rs.getString("description"));
        bread.setPreparationTime(rs.getInt("preparation_time"));
        bread.setColor(rs.getString("color"));
        return bread;
    };

    @Override
    public Bread save(Bread bread) {
        String sql = "INSERT INTO bread (name, description, preparation_time, color) VALUES (?, ?, ?, ?)";
        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, bread.getName());
            ps.setString(2, bread.getDescription());
            ps.setInt(3, bread.getPreparationTime());
            ps.setString(4, bread.getColor());
            return ps;
        }, keyHolder);

        bread.setId(keyHolder.getKey().intValue());
        return bread;
    }

    @Override
    public List<Bread> findAll() {
        String sql = "SELECT * FROM bread";
        return jdbcTemplate.query(sql, breadRowMapper);
    }

    @Override
    public Optional<Bread> findById(Integer id) {
        String sql = "SELECT * FROM bread WHERE id = ?";
        return jdbcTemplate.query(sql, breadRowMapper, id).stream().findFirst();
    }

    @Override
    public void deleteById(Integer id) {
        String sql = "DELETE FROM bread WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }

    @Override
    public Bread update(Bread bread) {
        String sql = "UPDATE bread SET name = ?, description = ?, preparation_time = ?, color = ? WHERE id = ?";
        jdbcTemplate.update(sql,
                bread.getName(),
                bread.getDescription(),
                bread.getPreparationTime(),
                bread.getColor(),
                bread.getId());
        return bread;
    }
}
