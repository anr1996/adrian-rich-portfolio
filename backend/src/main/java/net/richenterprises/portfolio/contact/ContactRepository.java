package net.richenterprises.portfolio.contact;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

/** Stores contact form messages. */
@Repository
public class ContactRepository {
    private final JdbcClient jdbcClient;

    public ContactRepository(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    public void save(ContactRequest request) {
        jdbcClient.sql("""
                INSERT INTO contact_messages (name, email, body)
                VALUES (:name, :email, :body)
                """)
                .param("name", request.name())
                .param("email", request.email())
                .param("body", request.body())
                .update();
    }
}
