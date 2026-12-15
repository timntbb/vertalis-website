import { ArrowUpRight, Star } from "lucide-react";
import styles from "@/app/home.module.css";

const reviews = [
  {
    name: "Emma Sabine",
    profile: "112717597624894381966",
    text: "Tim was truly a class act to work with. He was able to help me navigate some tricky legal situations regarding my growing business. He went above and beyond and did more than he needed to. Highly recommend!",
  },
  {
    name: "Grant Teic",
    profile: "112665734546989038648",
    text: "So thankful for Tim Nichols! He is an incredibly knowledgeable attorney, and what truly sets him apart is his genuine kindness and compassion for others.",
    continuation: "It is immediately evident that his motivation comes from a sincere desire to help people in whatever way he can. He takes the time to listen, offers thoughtful guidance, and makes you feel that your concerns truly matter. It is refreshing to find someone who combines such a high level of professional expertise with genuine integrity and a heart for helping others. I would wholeheartedly recommend Tim to anyone seeking knowledgeable, trustworthy, and compassionate legal counsel!",
  },
  {
    name: "Katie Garrott",
    profile: "102471105778182915398",
    text: "Tim is a lifesaver. When an issue arose suddenly in my company, I had no idea what to do. I've never hired a lawyer before. He was compassionate, knowledgeable, and guided me step by step through everything. I felt 100x better knowing he was by my side. I told him he's got a repeat customer, but next time I'll use him proactively!",
  },
  {
    name: "Melody Andrews",
    profile: "103425065298473603972",
    text: "As an individual who is on the path of creating their own business, hiring Tim Nichols, and working with the Vertalis team, was a financially impactful business move. The contracts, the business partnerships, the financial exchanges, were (and continue to be) a foreign language. I highly recommend Vertalis for your business legal needs.",
  },
];

export default function ClientReviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className={`${styles.approach} ${styles.reviews}`}>
      <div className={styles.wrap}>
        <div data-reveal>
          <p className={styles.kicker}>Selected Google reviews</p>
          <h2 id="reviews-title" className={styles.sectionTitle}>In their <em>own words.</em></h2>
        </div>
        <div className={styles.reviewGrid}>
          {reviews.map(({ name, profile, text, continuation }) => (
            <figure key={profile} data-reveal>
              <figcaption>
                <a href={`https://www.google.com/maps/contrib/${profile}/reviews?hl=en`}
                  aria-label={`${name}’s Google reviews`} target="_blank" rel="noopener noreferrer">
                  {name} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <span role="img" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={15} fill="currentColor" aria-hidden="true" />)}
                </span>
              </figcaption>
              <blockquote>
                {text}
                {continuation && (
                  <details>
                    <summary><span>Read full review</span><span>Show less</span></summary>
                    {continuation}
                  </details>
                )}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
