import SeoHead from '../components/layout/SeoHead';
import AppShell from '../components/mobility/AppShell';
import BookingForm from '../components/mobility/BookingForm';
import JourneyPanel, { ServiceShortcuts } from '../components/mobility/JourneyPanel';
import { Phone } from 'lucide-react';
import { siteMeta } from '../components/siteData';
import {
  baseStructuredData,
  buildBreadcrumbSchema,
  buildPageSchema,
} from '../components/seo/knowledgeGraph';

export default function Home() {
  return (
    <>
      <SeoHead
        title="Taxi à Bonneville en Haute-Savoie"
        description="Taxi du Môle à Bonneville: trajets locaux, transferts aéroport Genève, gares, stations et transport sur réservation en Haute-Savoie."
        structuredData={[
          ...baseStructuredData,
          buildPageSchema({
            title: "Taxi à Bonneville en Haute-Savoie",
            description:
              "Taxi du Môle à Bonneville: trajets locaux, transferts aéroport Genève, gares, stations et transport sur réservation en Haute-Savoie.",
            path: "/",
          }),
          buildBreadcrumbSchema([{ name: "Accueil", href: "/" }]),
        ]}
      />
      <AppShell hero={
        <section className="app-brand-hero" aria-labelledby="home-brand-title">
          <h1 id="home-brand-title">Services de transport de personnes en Haute-Savoie</h1>
          <img
            className="app-brand-hero-image"
            src="https://res.cloudinary.com/do6qoswp/image/upload/v1794340950/Logo_taxi_manga_TAXI_DU_M%C3%94LE_mgjle6.png"
            alt="Taxi du Môle : notre chauffeur et le logo de la marque"
            fetchPriority="high"
          />
          <a href="#preparer-trajet" className="app-hero-scroll">Préparer mon trajet <span aria-hidden="true">↓</span></a>
          <a
            href={siteMeta.phoneHref}
            className="home-contact-call"
            aria-label={`Contactez-nous : appeler le ${siteMeta.phoneDisplay}`}
          >
            <Phone size={28} aria-hidden="true" />
            <span>Contactez-Nous<strong>{siteMeta.phoneDisplay}</strong></span>
          </a>
        </section>
      }>
        <div id="preparer-trajet" className="app-home-grid">
          <section className="app-home-booking">
            <p className="app-eyebrow"><span className="app-gold-dot"/> VOTRE TAXI, TOUT SIMPLEMENT</p>
            <h2 className="app-booking-title">Où souhaitez-vous <span>aller ?</span></h2>
            <p className="app-muted app-home-subtitle">Un départ, une destination. Nous nous occupons du trajet.</p>
            <BookingForm compact />
          </section>
          <JourneyPanel />
        </div>
        <div className="app-section-heading"><div><p className="app-eyebrow">À CHAQUE ENVIE, SON TRAJET</p><h2>Vous allez aimer prendre la route.</h2></div><span className="app-muted">Bonneville · Genève · Les Alpes</span></div>
        <ServiceShortcuts />
      </AppShell>
      <style jsx>{`
        .home-contact-call {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            width: 100%;
            max-width: 420px;
            min-height: 88px;
            margin: 20px auto 0;
            padding: 16px;
            border: 2px solid #d4d4d4;
            border-radius: 8px;
            background: #fff;
            color: #171717;
            font-size: 24px;
            font-weight: 800;
            line-height: 1.3;
            letter-spacing: 0;
            text-decoration: none;
          }
          .home-contact-call span {
            min-width: 0;
            overflow-wrap: anywhere;
          }
          .home-contact-call strong {
            display: block;
            margin-top: 4px;
            font-size: 20px;
            font-weight: 700;
          }
          .home-contact-call :global(svg) {
            flex-shrink: 0;
            color: #ffb600;
          }
          .home-contact-call:hover {
            background: #f5f5f5;
          }
          .home-contact-call:focus-visible {
            outline: 3px solid #171717;
            outline-offset: 4px;
          }
      `}</style>
    </>
  );
}
