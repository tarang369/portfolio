import { useMemo, useState } from "react";

import { projects } from "../constants";

const ExternalLinkIcon = () => (
    <svg
        aria-hidden="true"
        className="project-link-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M14 5H19V10"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
        />
        <path
            d="M10 14L19 5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
        />
        <path
            d="M19 14V18C19 18.5304 18.7893 19.0391 18.4142 19.4142C18.0391 19.7893 17.5304 20 17 20H6C5.46957 20 4.96086 19.7893 4.58579 19.4142C4.21071 19.0391 4 18.5304 4 18V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5H10"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
        />
    </svg>
);

const Works = () => {
    const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id);

    const activeProject = useMemo(
        () => projects.find((project) => project.id === activeProjectId) ?? projects[0],
        [activeProjectId]
    );

    return (
        <section className="section-block section-block--projects" id="work">
            <div className="shell-inner">
                <p className="section-kicker">My Projects</p>

                <div className="projects-layout">
                    <div className="projects-list" role="list">
                        {projects.map((project) => {
                            const isActive = project.id === activeProject.id;

                            return (
                                <button
                                    type="button"
                                    className={`project-row ${isActive ? "project-row--active" : ""}`}
                                    key={project.id}
                                    onClick={() => setActiveProjectId(project.id)}
                                >
                                    <span className="project-row__number">{project.index}</span>
                                    <span className="project-row__copy">
                                        <span className="project-row__title-line">
                                            <span className="project-row__title">{project.title}</span>
                                            {isActive ? (
                                                <a
                                                    className="project-row__external-link"
                                                    href={project.href}
                                                    onClick={(event) => event.stopPropagation()}
                                                    rel="noreferrer"
                                                    target="_blank"
                                                >
                                                    <span className="sr-only">
                                                        Open {project.title} in a new tab
                                                    </span>
                                                    <ExternalLinkIcon />
                                                </a>
                                            ) : null}
                                        </span>
                                        <span className="project-row__subtitle">{project.subtitle}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <aside className="project-preview" aria-live="polite">
                        {activeProject.image ? (
                            <img
                                alt={`${activeProject.title} preview`}
                                className="project-preview__image"
                                src={activeProject.image}
                            />
                        ) : (
                            <div className="project-preview__placeholder">
                                <span>{activeProject.title}</span>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default Works;
