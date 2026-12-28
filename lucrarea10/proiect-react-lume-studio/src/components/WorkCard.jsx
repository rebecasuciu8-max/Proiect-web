function WorkCard({ project }) {
    return (
        <article className="work-card">
            <a className="work-image" href="#contact" aria-label={`Discuss a project like ${project.title}`}>
                <img
                    src={`${import.meta.env.BASE_URL}${project.image}`}
                    alt={project.alt}
                    loading="lazy"
                />
                {project.featured && <span className="featured-label">Selected</span>}
            </a>
            <div className="work-meta">
                <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                </div>
                <div className="work-category">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                </div>
            </div>
        </article>
    );
}

export default WorkCard;
