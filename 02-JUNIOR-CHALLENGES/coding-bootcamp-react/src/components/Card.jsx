import arrowPrev from "../assets/images/icon-prev.svg";
import arrowNext from "../assets/images/icon-next.svg";

export function Card({ name, role, quote, image, nextCard, prevCard }) {
  return (
    <article className="testimonial-slider__card">
      <blockquote className="testimonial-slider__quote">“ {quote} ”</blockquote>
      <div className="testimonial-slider__img-container">
        <div className="testimonial-slider__slider">
          <button
            className="testimonial-slider__button"
            aria-label="go to previous testimonial"
            onClick={prevCard}
          >
            <img className="testimonial-slider__prev" src={arrowPrev} />
          </button>
          <button className="testimonial-slider__button" onClick={nextCard}>
            <img className="testimonial-slider__next" src={arrowNext} />
          </button>
        </div>
        <img
          className="testimonial-slider__avatar"
          src={`../src/assets${image}`}
          alt=""
        />
      </div>
      <footer className="testimonial-slider__author">
        <span className="testimonial-slider__name">{name} </span>
        <span className="testimonial-slider__role">{role}</span>
      </footer>
    </article>
  );
}
