package com.apoffice.backend.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "user")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @JsonIgnore
    @Column(nullable = false, length = 255)
    private String password;

    @Column(name = "nama_lengkap", nullable = false, length = 100)
    private String namaLengkap;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "jabatan_id")
    private Jabatan jabatanRef;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column(length = 255)
    private String foto;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public enum Role {
        ADMIN,
        EMPLOYEE
    }

    public enum Status {
        ACTIVE,
        INACTIVE
    }

    // getter & setter 
    public Long getId() {
    return id;
}

public String getUsername() {
    return username;
}

public String getPassword() {
    return password;
}

public String getNamaLengkap() {
    return namaLengkap;
}

public String getEmail() {
    return email;
}

@JsonProperty("jabatan")
public String getJabatan() {
    return jabatanRef == null ? null : jabatanRef.getNama();
}

@JsonIgnore
public boolean hasActiveJabatan() {
    return jabatanRef != null && jabatanRef.getStatus() == Jabatan.Status.ACTIVE;
}

@JsonProperty("jabatanId")
public Long getJabatanId() {
    return jabatanRef == null ? null : jabatanRef.getId();
}

public Role getRole() {
    return role;
}

public String getFoto() {
    return foto;
}

public Status getStatus() {
    return status;
}

public void setUsername(String username) {
    this.username = username;
}

public void setPassword(String password) {
    this.password = password;
}

public void setNamaLengkap(String namaLengkap) {
    this.namaLengkap = namaLengkap;
}

public void setEmail(String email) {
    this.email = email;
}

public void setJabatanRef(Jabatan jabatanRef) {
    this.jabatanRef = jabatanRef;
}

public void setRole(Role role) {
    this.role = role;
}

public void setStatus(Status status) {
    this.status = status;
}

public void setCreatedAt(LocalDateTime createdAt) {
    this.createdAt = createdAt;
}

public void setUpdatedAt(LocalDateTime updatedAt) {
    this.updatedAt = updatedAt;
}
}
