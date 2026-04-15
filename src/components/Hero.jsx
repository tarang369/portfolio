import { heroContent } from "../constants";

const Hero = () => {
    return (
        <section className="hero-section section-block" id="home">
            <div className="shell-inner hero-section__inner">
                <div className="hero-copy">
                    <p className="section-kicker">{heroContent.eyebrow}</p>
                    <h1 className="hero-heading">
                        <span>{heroContent.name.first}</span>{" "}
                        <span className="hero-heading__accent">{heroContent.name.last}</span>
                    </h1>
                    <p className="hero-summary">{heroContent.description}</p>

                    <div className="hero-actions">
                        <a
                            className="button-pill button-pill--filled"
                            href={heroContent.primaryCta.href}
                        >
                            {heroContent.primaryCta.label}
                        </a>
                        <a
                            className="button-pill button-pill--ghost"
                            href={heroContent.secondaryCta.href}
                        >
                            {heroContent.secondaryCta.label}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
