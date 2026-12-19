package com.boardingfinder.api.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/**
 * Populates initial development data automatically on startup when tables are empty.
 * Active only under the 'dev' profile so automated tests remain isolated.
 */
@Component
@Profile("dev")
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    @Override
    public void run(String... args) {
        log.info("DataSeeder ready (add repository seed logic once domain entities are created).");
    }
}
