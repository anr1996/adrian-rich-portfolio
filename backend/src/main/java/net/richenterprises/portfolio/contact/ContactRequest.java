package net.richenterprises.portfolio.contact;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** A message submitted through the public contact form. */
public record ContactRequest(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(min = 10, max = 5000) String body,
        @Size(max = 200) String website) {

    /** True when the hidden honeypot field was filled in, which only bots do. */
    public boolean isSpam() {
        return website != null && !website.isBlank();
    }
}
