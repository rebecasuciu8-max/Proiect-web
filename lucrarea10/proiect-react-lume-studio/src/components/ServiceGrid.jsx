import ServiceCard from "./ServiceCard.jsx";

function ServiceGrid({ services }) {
    return (
        <div className="service-grid">
            {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
            ))}
        </div>
    );
}

export default ServiceGrid;
