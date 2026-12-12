package com.kilnco.shop.controller;

import com.kilnco.shop.exception.ApiException;
import com.kilnco.shop.model.Category;
import com.kilnco.shop.model.Product;
import com.kilnco.shop.repository.CategoryRepository;
import com.kilnco.shop.repository.ProductRepository;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ProductController {
    private final ProductRepository products;
    private final CategoryRepository categories;

    public ProductController(ProductRepository products, CategoryRepository categories) {
        this.products = products; this.categories = categories;
    }

    @GetMapping("/products")
    public Page<Product> list(@RequestParam(defaultValue = "") String q,
                              @RequestParam(required = false) Long categoryId,
                              @RequestParam(defaultValue = "0") int page,
                              @RequestParam(defaultValue = "8") int size) {
        return products.search(q, categoryId, PageRequest.of(page, Math.min(size, 50), Sort.by("id").descending()));
    }

    @GetMapping("/products/{id}")
    public Product one(@PathVariable Long id) {
        return products.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
    }

    @GetMapping("/categories")
    public List<Category> categories() { return categories.findAll(); }
}
