package com.gst.invoice_system.config;

import com.gst.invoice_system.model.Role;
import com.gst.invoice_system.model.User;
import com.gst.invoice_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ROLE_ADMIN);
            userRepository.save(admin);

            User accountant = new User();
            accountant.setUsername("accountant");
            accountant.setPassword(passwordEncoder.encode("acc123"));
            accountant.setRole(Role.ROLE_ACCOUNTANT);
            userRepository.save(accountant);
            
            System.out.println("Sample users created: admin / admin123, accountant / acc123");
        }
    }
}
