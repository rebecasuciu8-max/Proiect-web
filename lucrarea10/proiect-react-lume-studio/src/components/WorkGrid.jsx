import WorkCard from "./WorkCard.jsx";

function WorkGrid({ projects }) {
    if (projects.length === 0) {
        return <p className="empty-message">New stories are coming soon.</p>;
    }

    return (
        <div className="work-grid">
            {projects.map((project) => (
                <WorkCard key={project.id} project={project} />
            ))}
        </div>
    );
}

export default WorkGrid;
