package net.richenterprises.portfolio.contact;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

/** Email a notification for each saved contact message. Failures are logged, never thrown. */
@Component
public class ContactNotifier {

    private static final Logger log = LoggerFactory.getLogger(ContactNotifier.class);

    private final JavaMailSender mailSender;
    private final String from;
    private final String to;

    public ContactNotifier(JavaMailSender mailSender,
            @Value("${spring.mail.username}") String from,
            @Value("${portfolio.contact.notify-to}") String to) {
        this.mailSender = mailSender;
        this.from = from;
        this.to = to;
    }

    public void sendNotification(ContactRequest request) {
        if (from.isBlank() || to.isBlank()) {
                log.warn("Contact email skipped: mail settings are not configured");
                return;
            }

        String name = request.name().replaceAll("[\\r\\n]", " ");

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(from);
        message.setTo(to);
        message.setReplyTo(request.email());
        message.setSubject("New portfolio message from " + name);
        message.setText("From: " + name + " <" + request.email() + ">\n\n" + request.body());

        try {
            mailSender.send(message);
        } catch (MailException e) {
            log.error("Could not send contact email notification", e);
        }

    }

}
