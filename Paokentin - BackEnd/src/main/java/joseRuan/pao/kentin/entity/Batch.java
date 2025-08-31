package joseRuan.pao.kentin.entity;

import java.time.LocalDateTime;


public class Batch {
    private Integer id;
    private Integer breadId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private  Bread bread;

    public Bread getBread() {
        return bread;
    }

    public void setBread(Bread bread) {
        this.bread = bread;
    }

    public Batch() {}

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getBreadId() {
        return breadId;
    }

    public void setBreadId(Integer breadId) {
        this.breadId = breadId;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }
}

