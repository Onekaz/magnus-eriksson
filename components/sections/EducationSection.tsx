// components/sections/EducationSection.tsx

import { ExternalLink } from "@/components/icons";
import type { SiteContent } from "@/lib/content/profile";
import styles from "./sections.module.css";

type EducationSectionProps = {
  content: SiteContent;
};

export default function EducationSection({ content }: EducationSectionProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className={`${styles.pageSection} ${styles.standardSection} ${styles.educationSection}`}
    >
      <h2 id="education-heading" className={styles.sectionHeading}>
        {content.education.heading}
      </h2>

      <div className={styles.educationSubsections}>
        {content.education.subsections.map((subsection) => (
          <section
            key={subsection.id}
            aria-labelledby={`education-${subsection.id}-heading`}
            className={styles.educationSubsection}
          >
            <h3
              id={`education-${subsection.id}-heading`}
              className={styles.educationSubheading}
            >
              {subsection.heading}
            </h3>

            <div className={styles.educationList}>
              {content.education.entries
                .filter((entry) => entry.category === subsection.id)
                .map((entry) => (
                  <article
                    key={entry.title}
                    className={
                      entry.category === "additional"
                        ? `${styles.educationEntry} ${styles.educationAdditionalEntry}`
                        : styles.educationEntry
                    }
                    data-education-title={entry.title}
                  >
                    <div className={styles.educationEntryMeta}>
                      <h4 className={styles.educationTitle}>{entry.title}</h4>
                      <p className={styles.educationInstitution}>{entry.institution}</p>
                    </div>

                    {entry.theses ? (
                      <div className={styles.educationThesisList}>
                        {entry.theses.map((thesis) => (
                          <div key={`${entry.title}-${thesis.label}`} className={styles.educationThesisItem}>
                            <p className={styles.educationThesisLabel}>{thesis.label}</p>
                            <p className={styles.educationThesisTitle}>
                              {thesis.title}
                              {thesis.href ? (
                                <a
                                  href={thesis.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.educationThesisLink}
                                  aria-label={`${thesis.title} (PDF)`}
                                >
                                  <ExternalLink className={styles.educationThesisLinkIcon} />
                                </a>
                              ) : null}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
