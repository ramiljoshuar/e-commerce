package com.kilnco.shop.config;

import com.kilnco.shop.model.*;
import com.kilnco.shop.repository.*;
import java.math.BigDecimal;
import java.util.Map;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Fills an empty database with demo data and an admin account (admin@kilnco.com / admin123). */
@Component
public class DataSeeder implements CommandLineRunner {
    private final CategoryRepository categories;
    private final ProductRepository products;
    private final UserRepository users;
    private final PasswordEncoder encoder;

    public DataSeeder(CategoryRepository c, ProductRepository p, UserRepository u, PasswordEncoder e) {
        this.categories = c; this.products = p; this.users = u; this.encoder = e;
    }

    @Override
    public void run(String... args) {
        if (!users.existsByEmail("admin@kilnco.com")) {
            User admin = new User();
            admin.setName("Admin");
            admin.setEmail("admin@kilnco.com");
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole("ADMIN");
            users.save(admin);
        }
        if (categories.count() > 0) return;

        Category kitchen = categories.save(new Category("Kitchen"));
        Category decor = categories.save(new Category("Decor"));
        Category textiles = categories.save(new Category("Textiles"));

        Object[][] data = {
            {"Speckled Stoneware Mug", "Wheel-thrown 350 ml mug with a satin glaze.", "18.00", 40, kitchen},
            {"Ash Glaze Serving Bowl", "Wide bowl for salads and shared dishes.", "42.00", 15, kitchen},
            {"Walnut Cutting Board", "End-grain walnut, finished with food-safe oil.", "56.00", 12, kitchen},
            {"Pour-Over Coffee Set", "Ceramic dripper and carafe, 600 ml.", "64.00", 9, kitchen},
            {"Bud Vase Trio", "Three hand-pinched vases in matching glaze.", "34.00", 20, decor},
            {"Brass Candle Holder", "Cast brass, fits standard taper candles.", "28.00", 25, decor},
            {"Terracotta Planter", "Unglazed planter with drainage saucer.", "22.00", 30, decor},
            {"Linen Table Runner", "Stonewashed linen, 180 cm long.", "38.00", 18, textiles},
            {"Block-Printed Cushion Cover", "Cotton cover with natural-dye print.", "26.00", 22, textiles},
            {"Waffle Hand Towel Set", "Set of two quick-dry cotton towels.", "24.00", 35, textiles},
        };
        for (Object[] d : data) {
            Product p = new Product();
            p.setName((String) d[0]);
            p.setDescription((String) d[1]);
            p.setPrice(new BigDecimal((String) d[2]));
            p.setStock((Integer) d[3]);
            p.setCategory((Category) d[4]);
            p.setImageUrl("https://picsum.photos/seed/" + ((String) d[0]).replace(' ', '-') + "/600/450");
            products.save(p);
        }
    }
}
