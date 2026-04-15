import { useMemo, useState } from "react";

import { testimonials } from "../constants";

const ArrowIcon = ({ direction = "left" }) => (
    <svg
        aria-hidden="true"
        className="testimonial-arrow__icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d={direction === "left" ? "M15 6L9 12L15 18" : "M9 6L15 12L9 18"}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
    </svg>
);

const Feedbacks = () => {
    const [startIndex, setStartIndex] = useState(0);

    const visibleTestimonials = useMemo(() => {
        const visibleCount = 3;

        return Array.from({ length: visibleCount }, (_, offset) => {
            return testimonials[(startIndex + offset) % testimonials.length];
        });
    }, [startIndex]);

    return (
        <section className="section-block section-block--testimonials" id="testimonials">
            <div className="shell-inner">
                <p className="section-kicker">Testimonials</p>

                <div className="testimonials-carousel">
                    <button
                        type="button"
                        className="testimonial-arrow"
                        onClick={() =>
                            setStartIndex(
                                (currentIndex) =>
                                    (currentIndex - 1 + testimonials.length) % testimonials.length
                            )
                        }
                    >
                        <span className="sr-only">Show previous testimonials</span>
                        <ArrowIcon direction="left" />
                    </button>

                    <div className="testimonial-grid">
                        {visibleTestimonials.map((testimonial) => (
                            <article className="testimonial-card" key={testimonial.id}>
                                <p className="testimonial-card__quote">
                                    “{testimonial.quote}”
                                </p>

                                <div className="testimonial-card__author">
                                    <div className="testimonial-avatar" aria-hidden="true">
                                        {testimonial.initials}
                                    </div>
                                    <div>
                                        <p className="testimonial-card__name">{testimonial.name}</p>
                                        <p className="testimonial-card__title">
                                            {testimonial.title}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="testimonial-arrow"
                        onClick={() =>
                            setStartIndex(
                                (currentIndex) => (currentIndex + 1) % testimonials.length
                            )
                        }
                    >
                        <span className="sr-only">Show next testimonials</span>
                        <ArrowIcon direction="right" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Feedbacks;
