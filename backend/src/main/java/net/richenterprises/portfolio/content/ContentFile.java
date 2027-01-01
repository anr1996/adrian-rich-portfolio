package net.richenterprises.portfolio.content;

import java.time.LocalDate;
import java.util.List;

/**
 * The shape of content.yml. Jackson reads the file into these records,
 * matching each YAML key to the record component with the same name.
 */
public record ContentFile(
        Profile profile,
        List<Link> links,
        List<Education> education,
        List<Certification> certifications,
        List<Project> projects,
        List<Experience> experience,
        List<SkillGroup> skills) {

    public record Profile(String fullName, String headline, String location, String bio) {
    }

    public record Link(String label, String url) {
    }

    public record Education(String institution, String credential, String status, LocalDate startDate, LocalDate endDate, String description) {
    }

    public record Certification(String name, String issuer, LocalDate issuedOn, LocalDate expiresOn) {
    }

    public record Project(String slug, String title, String summary, String description,
            String repoUrl, String demoUrl, boolean featured, boolean published, List<String> tags) {

        /** A project with no tags line gets an empty list instead of null. */
        public Project {
            tags = tags == null ? List.of() : tags;
        }
    }

    public record Experience(String title, String organization, String location,
        LocalDate startDate, LocalDate endDate, String description) {
    }

    public record SkillGroup(String category, List<String> names) {
    }
}
