import {
    About,
    Contact,
    Experience,
    Feedbacks,
    Hero,
    Navbar,
    Tech,
    Works,
} from "./components";

const App = () => {
    return (
        <div className="homepage-shell">
            <Navbar />
            <main className="homepage-main">
                <Hero />
                <About />
                <Tech />
                <Works />
                <Experience />
                <Feedbacks />
                <Contact />
            </main>
        </div>
    );
};

export default App;
