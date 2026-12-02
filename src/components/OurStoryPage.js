import { Link } from 'react-router-dom';

function OurStoryPage() {
  return (
    <main className="our-story-page container-fluid">
      <section aria-labelledby="our-story-title" className="our-story-content">
        <p className="eyebrow">Charlotte Folk · Our story</p>
        <h1 id="our-story-title">
          Everyday pieces,
          <br />
          made to feel like you.
        </h1>
        <p>
          Charlotte Folk is about easy pieces with thoughtful details and room
          for personal style. We believe getting dressed should feel
          comfortable, uncomplicated, and unmistakably you.
        </p>
        <p>
          From everyday essentials to expressive colors, our edit is designed
          for the moments that make up real life.
        </p>
        <Link className="btn btn-dark our-story-link" to="/?screen=collection">
          Explore the collection
        </Link>
      </section>
    </main>
  );
}

export default OurStoryPage;
