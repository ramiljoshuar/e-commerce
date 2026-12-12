package com.kilnco.shop.controller;

import static com.kilnco.shop.dto.Dtos.ProductRequest;

import com.kilnco.shop.exception.ApiException;
import com.kilnco.shop.model.Product;
import com.kilnco.shop.repository.CategoryRepository;
import com.kilnco.shop.repository.ProductRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/products")
public class AdminController {
    private final ProductRepository products;
    private final CategoryRepository categories;

    public AdminController(ProductRepository products, CategoryRepository categories) {
        this.products = products; this.categories = categories;
    }

    @PostMapping
    public Product create(@Valid @RequestBody ProductRequest req) { return products.save(apply(new Product(), req)); }

    @PutMapping("/{id}")
    public Product update(@PathVariable Long id, @Valid @RequestBody ProductRequest req) {
        Product p = products.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
        return products.save(apply(p, req));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { products.deleteById(id); }

    private Product apply(Product p, ProductRequest r) {
        p.setName(r.name());
        p.setDescription(r.description());
        p.setPrice(r.price());
        p.setStock(r.stock());
        p.setImageUrl(r.imageUrl());
        p.setCategory(categories.findById(r.categoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Unknown category")));
        return p;
    }
}
