package com.kilnco.shop.controller;

import static com.kilnco.shop.dto.Dtos.*;

import com.kilnco.shop.service.OrderService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) { this.service = service; }

    @PostMapping
    public OrderResponse place(Authentication auth, @Valid @RequestBody OrderRequest req) {
        return service.place(auth.getName(), req);
    }

    @GetMapping
    public List<OrderResponse> mine(Authentication auth) { return service.mine(auth.getName()); }
}
