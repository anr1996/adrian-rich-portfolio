package net.richenterprises.portfolio.contact;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Accepts messages from the contact form. */
@RestController
@RequestMapping("/api/contact")
public class ContactController {
    private final ContactRepository repository;

    private final ContactNotifier notifier;

    public ContactController(ContactRepository repository, ContactNotifier notifier) {
        this.repository = repository;
        this.notifier = notifier;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void submit(@Valid @RequestBody ContactRequest request) {
        if (request.isSpam()) {
            return;
        }
        repository.save(request);
        notifier.sendNotification(request);
    }
}

