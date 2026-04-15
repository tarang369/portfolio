import { useMemo, useState } from "react";

import { experiences } from "../constants";

const Experience = () => {
    const [activeExperienceId, setActiveExperienceId] = useState(experiences[0]?.id);

    const activeExperience = useMemo(
        () =>
            experiences.find((experience) => experience.id === activeExperienceId) ??
            experiences[0],
        [activeExperienceId]
    );

    return (
        <section className="section-block section-block--experience">
            <div className="shell-inner">
                <p className="section-kicker">Recent Experience</p>

                <div className="experience-layout">
                    <div className="experience-timeline" aria-label="Experience timeline">
                        <span className="experience-timeline__line" aria-hidden="true" />
                        {experiences.map((experience) => {
                            const isActive = experience.id === activeExperience.id;

                            return (
                                <button
                                    type="button"
                                    className={`timeline-item ${isActive ? "timeline-item--active" : ""}`}
                                    key={experience.id}
                                    onClick={() => setActiveExperienceId(experience.id)}
                                >
                                    <span className="timeline-item__dot" aria-hidden="true" />
                                    <span className="timeline-item__company">{experience.company}</span>
                                    <span className="timeline-item__role">{experience.role}</span>
                                    <span className="timeline-item__year">{experience.year}</span>
                                </button>
                            );
                        })}
                    </div>

                    <article className="experience-card">
                        <div className="experience-card__meta">
                            <p className="experience-card__company">
                                {activeExperience.company} <span>{activeExperience.year}</span>
                            </p>
                            <div className="experience-card__tags">
                                {activeExperience.tags.map((tag) => (
                                    <span className="experience-tag" key={tag}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <h2 className="experience-card__title">{activeExperience.role}</h2>
                        <p className="experience-card__description">
                            {activeExperience.description}
                        </p>

                        <a
                            className="button-pill button-pill--ghost experience-card__cta"
                            href={activeExperience.resumeHref}
                        >
                            View Resume
                        </a>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default Experience;
