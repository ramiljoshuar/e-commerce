package com.kilnco.shop.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class Dtos {
    public record RegisterRequest(@NotBlank String name, @NotBlank @Email String email, @NotBlank @Size(min = 6) String password) {}
    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}
    public record AuthResponse(String token, String name, String email, String role) {}

    public record ProductRequest(@NotBlank String name, String description,
                                 @NotNull @DecimalMin("0.01") BigDecimal price,
                                 @Min(0) int stock, String imageUrl, @NotNull Long categoryId) {}

    public record OrderItemRequest(@NotNull Long productId, @Min(1) int quantity) {}
    public record OrderRequest(@NotEmpty List<@Valid OrderItemRequest> items) {}

    public record OrderLine(Long productId, String productName, int quantity, BigDecimal unitPrice) {}
    public record OrderResponse(Long id, LocalDateTime createdAt, String status, BigDecimal total, List<OrderLine> items) {}
}
