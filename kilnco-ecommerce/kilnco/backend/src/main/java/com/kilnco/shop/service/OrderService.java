package com.kilnco.shop.service;

import static com.kilnco.shop.dto.Dtos.*;

import com.kilnco.shop.exception.ApiException;
import com.kilnco.shop.model.*;
import com.kilnco.shop.repository.*;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {
    private final OrderRepository orders;
    private final ProductRepository products;
    private final UserRepository users;

    public OrderService(OrderRepository o, ProductRepository p, UserRepository u) {
        this.orders = o; this.products = p; this.users = u;
    }

    /** Prices come from the database, never from the client. Stock changes and the order save in one transaction. */
    @Transactional
    public OrderResponse place(String email, OrderRequest req) {
        User user = users.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Please sign in again"));
        CustomerOrder order = new CustomerOrder();
        order.setUser(user);
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest item : req.items()) {
            Product p = products.findForUpdate(item.productId())
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product " + item.productId() + " no longer exists"));
            if (p.getStock() < item.quantity()) {
                throw new ApiException(HttpStatus.CONFLICT, "Only " + p.getStock() + " left of " + p.getName());
            }
            p.setStock(p.getStock() - item.quantity());

            OrderItem oi = new OrderItem();
            oi.setOrder(order);
            oi.setProduct(p);
            oi.setQuantity(item.quantity());
            oi.setUnitPrice(p.getPrice());
            order.getItems().add(oi);
            total = total.add(p.getPrice().multiply(BigDecimal.valueOf(item.quantity())));
        }
        order.setTotal(total);
        return toResponse(orders.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> mine(String email) {
        return orders.findByUserEmailOrderByCreatedAtDesc(email).stream().map(this::toResponse).toList();
    }

    private OrderResponse toResponse(CustomerOrder o) {
        List<OrderLine> lines = o.getItems().stream()
                .map(i -> new OrderLine(i.getProduct().getId(), i.getProduct().getName(), i.getQuantity(), i.getUnitPrice()))
                .toList();
        return new OrderResponse(o.getId(), o.getCreatedAt(), o.getStatus(), o.getTotal(), lines);
    }
}
