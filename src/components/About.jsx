import { aboutContent, stats } from "../constants";

const About = () => {
    return (
        <section className="section-block section-block--about" id="about">
            <div className="shell-inner">
                <div className="section-panel section-panel--about">
                    <div className="about-copy">
                        <p className="section-kicker">{aboutContent.eyebrow}</p>
                        <h2 className="section-heading section-heading--about">
                            {aboutContent.description}
                        </h2>
                    </div>

                    <div className="portrait-placeholder" aria-hidden="true" />
                </div>

                <div className="stats-grid" aria-label="Key portfolio highlights">
                    {stats.map((stat) => (
                        <article className="stat-card" key={stat.label}>
                            <p className="stat-card__value">{stat.value}</p>
                            <p className="stat-card__label">{stat.label}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
