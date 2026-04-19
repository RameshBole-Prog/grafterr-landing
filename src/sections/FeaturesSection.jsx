import { useContent } from "../hooks/useContent";
import { fetchFeaturesContent } from "../services/api";
import GradientText from "../components/ui/GradientText";
import ProductCard from "../components/ui/ProductCard";
import Carousel from "../components/ui/Carousel";

export default function FeaturesSection() {
    const { data, loading, error, retry } = useContent(fetchFeaturesContent);

    if (loading) return <p>Loading...</p>;

    if (error)
        return (
            <div>
                <p>Failed to load features</p>
                <button onClick={retry}>Retry</button>
            </div>
        );

    return (
        <section className="container">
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