// lib/content/profile.ts

export type SiteLanguage = "en" | "sv";

export const CONTACT_MAILTO_HREF = "mailto:eriksson.magnus@outlook.com";
export const CONTACT_PHONE_HREF = "tel:+46708733320";
export const CONTACT_LINKEDIN_HREF = "https://www.linkedin.com/in/magnus-eriksson-se/";

export type NavigationTargetId = "about" | "achievements" | "resume" | "skills" | "education" | "contact";
export type MobileNavigationIcon = "profile" | "achievements" | "list" | "lightbulb" | "graduation";

export type ResumeEntry = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  startDate: string;
  endDate: string;
  responsibilities: readonly string[];
  description: string;
  descriptionLead?: string;
  achievementLabel?: string;
  showTimelineMarker?: boolean;
};

export type ResumeBlock =
  | {
      type: "entry";
      entry: ResumeEntry;
    }
  | {
      type: "timelineGroup";
      entries: readonly ResumeEntry[];
    };

export type EducationThesis = {
  label: string;
  title: string;
  href?: string;
};

export type EducationCategory = "academic" | "additional";

export type EducationEntry = {
  category: EducationCategory;
  title: string;
  institution: string;
  theses?: readonly EducationThesis[];
};

export type SiteContent = {
  header: {
    name: string;
    desktopSubtitle: string;
    mobileSubtitle: string;
    languageLabel: string;
    languageButtonAriaLabel: string;
    englishLanguageLabel: string;
    swedishLanguageLabel: string;
  };
  navigation: {
    desktopAriaLabel: string;
    mobileAriaLabel: string;
    desktopItems: readonly {
      targetId: NavigationTargetId;
      label: string;
    }[];
    mobileItems: readonly {
      targetId: Exclude<NavigationTargetId, "contact">;
      label: string;
      icon: MobileNavigationIcon;
    }[];
  };
  about: {
    heading: string;
    imageAlt: string;
    paragraphs: readonly string[];
  };
  achievements: {
    heading: string;
    items: readonly {
      headline: string;
      title: string;
      description: string;
      company: string;
      metric?: boolean;
    }[];
  };
  resume: {
    heading: string;
    download: {
      href: string;
      ariaLabel: string;
    };
    blocks: readonly ResumeBlock[];
  };
  skills: {
    heading: string;
    groups: readonly {
      title: string;
      skills: readonly string[];
    }[];
  };
  education: {
    heading: string;
    subsections: readonly {
      id: EducationCategory;
      heading: string;
    }[];
    entries: readonly EducationEntry[];
  };
  contact: {
    heading: string;
    emailDisplay: string;
    phoneDisplay: string;
    linkedInDisplay: string;
  };
  contactSheet: {
    closeLabel: string;
    closeButtonAriaLabel: string;
    dialogAriaLabel: string;
  };
  chat: {
    suggestedQuestions: readonly string[];
    rotatingSuggestedQuestions: readonly string[];
    exampleQuestionsLabel: string;
    refreshQuestionsAriaLabel: string;
    triggerLabel: string;
    heading: string;
    intro: string;
    placeholder: string;
    sendLabel: string;
    clearInputAriaLabel: string;
    closeButtonAriaLabel: string;
    dialogAriaLabel: string;
    noAnswer: string;
  };
};

export function getResumeEntries(content: SiteContent): readonly ResumeEntry[] {
  return content.resume.blocks.flatMap((block) =>
    block.type === "entry" ? [block.entry] : block.entries,
  );
}
