import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import WorkGrid from "./components/WorkGrid.jsx";
import ServiceGrid from "./components/ServiceGrid.jsx";
import Footer from "./components/Footer.jsx";
import portfolio from "./data/portfolio.json";
import services from "./data/services.json";

const links = [
    { label: "Work", href: "#work" },
    { label: "Studio", href: "#studio" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
];

function App() {
    const selectedWork = portfolio.filter((project) => project.featured);

    return (
        <>
            <Header links={links} />
            <main>
                <Hero
                    eyebrow="Independent photography studio · Oradea / Available worldwide"
                    title="Images that"
                    accent="stay with you."
                    description="A considered approach to portrait, editorial and brand photography. Honest moments, thoughtful composition and a timeless point of view."
                    image="img/studio-hero.svg"
                />

                <Section
                    id="work"
                    eyebrow="01 / Selected work"
                    title="A collection of visual stories"
                    description="A selection of moments, people and details. Each frame is shaped by light, mood and the story behind it."
                >
                    <WorkGrid projects={portfolio} />
                </Section>

                <Section
                    id="studio"
                    eyebrow="02 / The studio"
                    title="Quiet images. Lasting impressions."
                    description="LUMÉ STUDIO is a photography space built around thoughtful direction, natural expression and an editorial sensibility. The intention is simple: create images that feel considered, personal and timeless."
                >
                    <div className="studio-note">
                        <span className="studio-mark">L.</span>
                        <p>Light is more than a technical choice. It is the language of every story we tell.</p>
                    </div>
                </Section>

                <Section
                    id="services"
                    eyebrow="03 / What we do"
                    title="The focus, in a few words"
                    description="From a personal portrait to a complete visual direction for a brand, every project starts with a conversation."
                >
                    <ServiceGrid services={services} />
                </Section>

                <Section
                    id="contact"
                    eyebrow="04 / Begin a story"
                    title="Let's create something meaningful."
                    description="Have a project in mind? Share a little about it and let's explore what we can make together."
                >
                    <p className="contact-note">Booking details and the contact form will be added in the next project stage.</p>
                </Section>
            </main>
            <Footer studio="LUMÉ STUDIO" year={new Date().getFullYear()} />
        </>
    );
}

export default App;
