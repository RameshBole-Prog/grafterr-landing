import { useContent } from "../hooks/useContent";
import { fetchFeaturesContent } from "../services/api";
import GradientText from "../components/ui/GradientText";
import ProductCard from "../components/ui/ProductCard";
import Carousel from "../components/ui/Carousel";
import Skeleton from "../components/ui/Skeleton";

export default function FeaturesSection() {
    const { data, loading, error, retry } = useContent(fetchFeaturesContent);

    if (loading) {
        return (
            <div className="skeleton-cards">
                <div className="skeleton-card">
                    <Skeleton height="100px" />
                    <Skeleton height="20px" />
                    <Skeleton height="15px" />
                </div>

                <div className="skeleton-card">
                    <Skeleton height="100px" />
                    <Skeleton height="20px" />
                    <Skeleton height="15px" />
                </div>

                <div className="skeleton-card">
                    <Skeleton height="100px" />
                    <Skeleton height="20px" />
                    <Skeleton height="15px" />
                </div>
            </div>
        );
    }

    if (error)
        return (
            <section className="container">
                <div className="error-box">
                    <p>Failed to load content.</p>
                    <button className="retry-btn" onClick={retry}>
                        Retry
                    </button>
                </div>
            </section>
        );

    return (
        <section className="container fade-in">
            <h2>
                {data.title} <GradientText>{data.titleAccent}</GradientText>
            </h2>

            <p>{data.subtitle}</p>

            <Carousel
                items={data.products.map((item) => (
                    <ProductCard key={item.id} {...item} />
                ))}
            />
        </section>
    );
}