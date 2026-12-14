import "./index.css";
import { Card } from "./components/Card";
import { useTestimonial } from "./hooks/hooks.js";

function App() {
  const { data, indexCard, prevCard, nextCard } = useTestimonial();

  return (
    <main className="testimonial-slider">
      <Card
        key={data[indexCard].id}
        name={data[indexCard].name}
        role={data[indexCard].role}
        quote={data[indexCard].quote}
        image={data[indexCard].image}
        nextCard={nextCard}
        prevCard={prevCard}
      />
    </main>
  );
}

export default App;
