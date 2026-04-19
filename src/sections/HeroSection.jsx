import { useContent } from "../hooks/useContent";
import { fetchHeroContent } from "../services/api";
import GradientText from "../components/ui/GradientText";
import Skeleton from "../components/ui/Skeleton";

export default function HeroSection() {
    const { data, loading, error, retry } = useContent(fetchHeroContent);

    if (loading) {
        return (
            <section className="container">
                <div className="skeleton-stack">
                    <Skeleton height="40px" />
                    <Skeleton height="20px" />
                    <Skeleton height="40px" />
                </div>
            </section>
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
            <h1>
                {data.headlinePrefix}{" "}
                <GradientText>{data.headlineGradient}</GradientText>
            </h1>

            <p>{data.subheadline}</p>

            <button className="cta-btn">{data.cta}</button>
        </section>
    );
}