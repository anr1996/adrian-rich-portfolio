package net.richenterprises.portfolio.contact;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

import net.richenterprises.portfolio.TestcontainersConfiguration;


/** 
* Test the contact form endpoint against a real PostgreSQL 18 container.
*/
@Import(TestcontainersConfiguration.class)
@SpringBootTest(properties = {
    "spring.mail.username=site@example.com",
    "portfolio.contact.notify-to=owner@example.com" })
@AutoConfigureMockMvc
class ContactControllerTests {

    @MockitoBean
    private JavaMailSender mailSender;

    @Autowired
    private MockMvcTester mvc;

    @Autowired
    private JdbcClient jdbcClient;

    @AfterEach
    void deleteMessages() {
        jdbcClient.sql("DELETE FROM contact_messages").update();
    }

    @Test
    void ValidMessageIsStoredAndReturnsCreated() {
        assertThat(mvc.post().uri("/api/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {"name": "Ada", "email": "ada@example.com", "body": "Hello, this is a test."}
                        """))
                .hasStatus(HttpStatus.CREATED);

        String storedEmail = jdbcClient.sql("SELECT email FROM contact_messages")
                .query(String.class)
                .single();
        assertThat(storedEmail).isEqualTo("ada@example.com");

        ArgumentCaptor<SimpleMailMessage> sent = ArgumentCaptor.forClass(SimpleMailMessage.class);
        verify(mailSender).send(sent.capture());
        assertThat(sent.getValue().getTo()).containsExactly("owner@example.com");
        assertThat(sent.getValue().getReplyTo()).isEqualTo("ada@example.com");
    }

    @Test
    void invalidMessageIsRejectedAndNotStored() {
        assertThat(mvc.post().uri("/api/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {"name": "", "email": "not-an-email", "body": "short"}
                        """))
                .hasStatus(HttpStatus.BAD_REQUEST);

        assertThat(countMessages()).isZero();
        verify(mailSender, never()).send(any(SimpleMailMessage.class));
    }

    @Test
    void bodyOverFiveThousandCharactersIsRejected() {
        String json = """
                {"name": "Ada", "email": "ada@example.com", "body": "%s"}
                """.formatted("x".repeat(5001));

        assertThat(mvc.post().uri("/api/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .hasStatus(HttpStatus.BAD_REQUEST);

        assertThat(countMessages()).isZero();
        verify(mailSender, never()).send(any(SimpleMailMessage.class));

    }

    @Test
    void honeypotSubmissionIsAcceptedButNotStored() {
        assertThat(mvc.post().uri("/api/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {"name": "Bot", "email": "bot@example.com", "body": "Buy cheap things! Don't ask any questions!", "website": "http://spam.example"}
                        """))
                .hasStatus(HttpStatus.CREATED);
        assertThat(countMessages()).isZero();
        verify(mailSender, never()).send(any(SimpleMailMessage.class));

    }

    private long countMessages() {
        return jdbcClient.sql("SELECT count(*) FROM contact_messages")
                    .query(Long.class)
                    .single();
    }
}
