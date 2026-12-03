import Link from 'next/link';
import BuildingBlocksStats from '@/components/graphics/BuildingBlocksStats';
import CommunityBenefits from '@/components/graphics/CommunityBenefits';
import OnePagerDownload from '../components/OnePagerDownload';

// Quality of Life — combines the former "Texas Is Growing" (/fueling-growth)
// and "Quality of Life" pages, from the 26-12-01 TACA "Quality of Life Revised
// Web Page Content" doc. /fueling-growth redirects here (next.config.js).
export const metadata = {
  title: 'Quality of Life',
  description:
    'The measure of progress is not just how much Texas grows. It is how well our communities serve the people who call them home.',
  alternates: { canonical: '/quality' },
};

// Body + graphics use brand navy; the hero keeps the red accent, matching the
// other journey pages.
const ACCENT = '#002868';
const HERO_ACCENT = '#BF0A30';

export default function QualityPage() {
  return (
    <div className="page--accent" style={{ '--accent': ACCENT, '--hero-accent': HERO_ACCENT }}>
      <header className="page-hero page-hero--tall page-hero--soft-overlay" style={{ '--hero-img': 'url(/images/stock/103219079-pennybacker-bridge-austin-texa.jpeg)' }}>
        <div className="page-hero-bg"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-content reveal">
            <span className="page-hero-icon"><img src="/images/icons/star_red.png" alt="" aria-hidden="true" /></span>
            <p className="eyebrow light">Quality of Life</p>
            <h1 className="page-hero-title"><span className="red">Quality of Life</span><br />Comes First</h1>
            <p className="page-hero-sub">The measure of progress is not just how much Texas grows. It is how well our communities serve the people who call them home.</p>
          </div>
        </div>
      </header>

      <article className="article article-body reveal">
        <p className="article-lead">Texas is growing. Let&rsquo;s build a better everyday life.</p>

        <p>For Texans, the questions are personal: Will my commute get longer? Can my family afford to live here? Are our schools and public services keeping up? Will our community remain a place we love?</p>
        <p>As Texas continues to add population and businesses, demand increases for housing, transportation, schools, healthcare and water infrastructure. Meeting those needs and improving the quality of life for every Texan requires investment in the systems communities depend on and the materials needed to build them.</p>
        <p>It&apos;s easy to forget how much material goes into the places Texans live, learn, heal, and gather. The average home takes 400 tons of aggregates. One mile of six-lane highway takes 15,000 cubic yards of concrete. A modern hospital takes 30,000. A high school football stadium takes 100,000. Even day to day, the average American uses the equivalent of 50 to 60 pounds of aggregates.</p>

        <div style={{ clear: 'both' }} />
        <h2>The roads you drive. The schools your kids attend. The place you call home.</h2>
        <p>From getting to work to turning on the kitchen faucet, Texans depend on infrastructure every day. Aggregates, cement and concrete help build the roads, homes, schools and water systems that make daily life possible. These materials aren&rsquo;t just used to build projects. They&rsquo;re used to build the places and connections families count on.</p>

        <div style={{ clear: 'both' }} />
        <h2>The building blocks behind everyday Texas</h2>
        <BuildingBlocksStats accentColor={ACCENT} />

        <div style={{ clear: 'both' }} />
        <h2>The benefits Texans feel every day</h2>
        <CommunityBenefits accentColor={ACCENT} />
        <p>Start with the road in front of your house. Reliable roads, bridges, and transportation infrastructure cut congestion and connect Texans to jobs, schools, healthcare, and recreation &mdash; which means more time with family and less time stuck in traffic. Those same materials make housing more affordable: every new neighborhood needs roads, utilities, drainage, sidewalks, and public infrastructure, and locally sourced materials help build it while keeping costs in check. And when minutes matter, durable infrastructure and strong transportation networks get patients and first responders to modern hospitals, ERs, and clinics fast.</p>
        <p>Clean water depends on it too. Treatment plants, reservoirs, drainage systems, and pipelines deliver safe drinking water and protect communities from flooding, day in and day out. Growing communities need new schools, expanded campuses, and athletic facilities &mdash; modern learning environments that help prepare the next generation for success. And the quality of that infrastructure decides where businesses put down roots: good roads, utilities, and transportation access attract employers, create jobs, and help Texas communities compete for investment.</p>
        <p>It shows up in the places people gather, too &mdash; parks, trails, sidewalks, sports complexes, and public plazas that make communities healthier and more connected, where families can spend time together. And it stretches every public dollar. Local construction materials lower transportation costs and deliver projects more efficiently, freeing up budget for roads, schools, and public safety.</p>

        <div style={{ clear: 'both' }} />
        <h2>More value for public dollars</h2>
        <p>Locally sourced construction materials help reduce transportation costs and support efficient project delivery, helping communities make the most of infrastructure investments.</p>
        <p>A dependable local supply of aggregates and concrete helps communities invest in essential infrastructure while keeping costs in check. The purpose is not simply to accommodate more growth. It is to help communities respond to change without losing sight of affordability and quality of life.</p>

        <div style={{ clear: 'both' }} />
        <h2>Keep quality of life at the center.</h2>
        <p>The conversation about Texas&rsquo; future should start with the people who live here and what they need to live well.</p>
        <p>Stay informed about the materials, infrastructure and decisions that shape your community.</p>
        <p><Link href="/take-action" className="btn-primary">Stay Informed</Link></p>

        <div style={{ clear: 'both' }} />
        <OnePagerDownload href="/one-pagers/quality-of-life-comes-first.pdf" label="Download the Quality of Life Comes First one-pager" />
      </article>
    </div>
  );
}
