import { useContent } from "../hooks/useContent";
import { fetchHeroContent } from "../services/api";
import GradientText from "../components/ui/GradientText";

export default function HeroSection() {
  const { data, loading, error, retry } = useContent(fetchHeroContent);

  if (loading) return <p>Loading...</p>;

  if (error)
    return (
      <div>
        <p>Something went wrong</p>
        <button onClick={retry}>Retry</button>
      </div>
    );

  return (
    <section className="container">
      <h1>
        {data.headlinePrefix}{" "}
        <GradientText>{data.headlineGradient}</GradientText>
      </h1>

      <p>{data.subheadline}</p>

      <button className="cta-btn">{data.cta}</button>
    </section>
  );
}