package net.richenterprises.portfolio.content;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import tools.jackson.databind.DeserializationFeature;
import tools.jackson.dataformat.yaml.YAMLMapper;

/**
 * Replaces the site content with the contents of content.yml at startup.
 * Everything runs in one transaction, so a bad file changes nothing.
 */
@Component
public class ContentLoader implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(ContentLoader.class);

    /** Child tables first: project_tags points at projects and tags. */
    private static final List<String> CONTENT_TABLES = List.of(
            "project_tags", "projects", "tags", "education", "certifications",
            "experience", "skills", "links", "profile");

    private final JdbcClient jdbcClient;

    public ContentLoader(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws IOException {
        ContentFile content = read();

        for (String table : CONTENT_TABLES) {
            jdbcClient.sql("DELETE FROM " + table).update();
        }

        insertProfile(required(content.profile(), "profile"));
        insertLinks(required(content.links(), "links"));
        insertEducation(required(content.education(), "education"));
        insertCertifications(required(content.certifications(), "certifications"));
        insertProjects(required(content.projects(), "projects"));
        insertExperience(required(content.experience(), "experience"));
        insertSkills(required(content.skills(), "skills"));

        log.info("Loaded content.yml: {} projects, {} jobs, {} skill groups",
                content.projects().size(), content.experience().size(), content.skills().size());
    }

    private ContentFile read() throws IOException {
        YAMLMapper mapper = YAMLMapper.builder()
                .enable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES)
                .disable(DeserializationFeature.FAIL_ON_NULL_FOR_PRIMITIVES)
                .build();
        try (InputStream in = new ClassPathResource("content.yml").getInputStream()) {
            return mapper.readValue(in, ContentFile.class);
        }
    }

    private void insertProfile(ContentFile.Profile profile) {
        jdbcClient.sql("""
                INSERT INTO profile (full_name, headline, location, bio)
                VALUES (:fullName, :headline, :location, :bio)
                """)
                .param("fullName", profile.fullName())
                .param("headline", profile.headline())
                .param("location", profile.location())
                .param("bio", clean(profile.bio()))
                .update();
    }

    private void insertLinks(List<ContentFile.Link> links) {
        for (int i = 0; i < links.size(); i++) {
            ContentFile.Link link = links.get(i);
            jdbcClient.sql("""
                    INSERT INTO links (label, url, display_order)
                    VALUES (:label, :url, :order)
                    """)
                    .param("label", link.label())
                    .param("url", link.url())
                    .param("order", i + 1)
                    .update();
        }
    }

    private void insertEducation(List<ContentFile.Education> education) {
        for (int i = 0; i < education.size(); i++) {
            ContentFile.Education entry = education.get(i);
            jdbcClient.sql("""
                    INSERT INTO education (institution, credential, status, start_date,
                                           end_date, description, display_order)
                    VALUES (:institution, :credential, :status, :startDate,
                            :endDate, :description, :order)
                    """)
                    .param("institution", entry.institution())
                    .param("credential", entry.credential())
                    .param("status", entry.status())
                    .param("startDate", entry.startDate())
                    .param("endDate", entry.endDate())
                    .param("description", clean(entry.description()))
                    .param("order", i + 1)
                    .update();
        }
    }

    private void insertCertifications(List<ContentFile.Certification> certifications) {
        for (int i = 0; i < certifications.size(); i++) {
            ContentFile.Certification cert = certifications.get(i);
            jdbcClient.sql("""
                    INSERT INTO certifications (name, issuer, issued_on, expires_on, display_order)
                    VALUES (:name, :issuer, :issuedOn, :expiresOn, :order)
                    """)
                    .param("name", cert.name())
                    .param("issuer", cert.issuer())
                    .param("issuedOn", cert.issuedOn())
                    .param("expiresOn", cert.expiresOn())
                    .param("order", i + 1)
                    .update();
        }
    }

    private void insertProjects(List<ContentFile.Project> projects) {
        for (int i = 0; i < projects.size(); i++) {
            ContentFile.Project project = projects.get(i);
            jdbcClient.sql("""
                    INSERT INTO projects (slug, title, summary, description, repo_url,
                                          demo_url, featured, published, display_order)
                    VALUES (:slug, :title, :summary, :description, :repoUrl,
                            :demoUrl, :featured, :published, :order)
                    """)
                    .param("slug", project.slug())
                    .param("title", project.title())
                    .param("summary", project.summary())
                    .param("description", clean(project.description()))
                    .param("repoUrl", project.repoUrl())
                    .param("demoUrl", project.demoUrl())
                    .param("featured", project.featured())
                    .param("published", project.published())
                    .param("order", i + 1)
                    .update();

            for (String tag : project.tags()) {
                jdbcClient.sql("INSERT INTO tags (name) VALUES (:name) ON CONFLICT (name) DO NOTHING")
                        .param("name", tag)
                        .update();
                jdbcClient.sql("""
                        INSERT INTO project_tags (project_id, tag_id)
                        SELECT p.id, t.id
                        FROM projects p
                        JOIN tags t ON t.name = :name
                        WHERE p.slug = :slug
                        """)
                        .param("name", tag)
                        .param("slug", project.slug())
                        .update();
            }
        }
    }

    private void insertExperience(List<ContentFile.Experience> experience) {
        for (int i = 0; i < experience.size(); i++) {
            ContentFile.Experience job = experience.get(i);
            jdbcClient.sql("""
                    INSERT INTO experience (title, organization, location, start_date,
                                            end_date, description, display_order)
                    VALUES (:title, :organization, :location, :startDate,
                            :endDate, :description, :order)
                    """)
                    .param("title", job.title())
                    .param("organization", job.organization())
                    .param("location", job.location())
                    .param("startDate", job.startDate())
                    .param("endDate", job.endDate())
                    .param("description", clean(job.description()))
                    .param("order", i + 1)
                    .update();
        }
    }

    private void insertSkills(List<ContentFile.SkillGroup> groups) {
        for (ContentFile.SkillGroup group : groups) {
            for (int i = 0; i < group.names().size(); i++) {
                jdbcClient.sql("""
                        INSERT INTO skills (name, category, display_order)
                        VALUES (:name, :category, :order)
                        """)
                        .param("name", group.names().get(i))
                        .param("category", group.category())
                        .param("order", i + 1)
                        .update();
            }
        }
    }

    /** Fails with a clear message when a whole section is missing from the file. */
    private static <T> T required(T value, String section) {
        if (value == null) {
            throw new IllegalStateException("content.yml is missing the '" + section + "' section");
        }
        return value;
    }

    /** Removes the trailing newline a YAML block (|) leaves at the end of the text. */
    private static String clean(String text) {
        return text == null ? null : text.strip();
    }
}

