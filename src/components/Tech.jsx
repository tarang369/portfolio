import { stackGroups } from "../constants";

const StackGlyph = ({ item }) => {
    if (item.icon) {
        return (
            <img
                alt=""
                aria-hidden="true"
                className="stack-chip__icon-image"
                src={item.icon}
            />
        );
    }

    return <span className="stack-chip__icon-text">{item.glyph}</span>;
};

const Tech = () => {
    return (
        <section className="section-block section-block--stack">
            <div className="shell-inner">
                <p className="section-kicker">My Stack</p>

                <div className="stack-groups">
                    {stackGroups.map((group) => (
                        <div className="stack-row" key={group.title}>
                            <h2 className="stack-row__title">{group.title}</h2>
                            <div className="stack-row__items">
                                {group.items.map((item) => (
                                    <div className="stack-chip" key={item.label}>
                                        <span
                                            className={`stack-chip__icon ${
                                                item.glyph ? "stack-chip__icon--glyph" : ""
                                            }`}
                                            aria-hidden="true"
                                        >
                                            <StackGlyph item={item} />
                                        </span>
                                        <span className="stack-chip__label">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Tech;
