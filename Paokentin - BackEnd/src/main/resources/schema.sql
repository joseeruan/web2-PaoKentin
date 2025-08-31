CREATE TABLE BREAD (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    preparation_time INT NOT NULL,
    color VARCHAR(20)
);

CREATE TABLE BATCH (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bread_id INT NOT NULL,
    quantity INT NOT NULL,
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP,
    FOREIGN KEY (bread_id) REFERENCES bread(id)
);
