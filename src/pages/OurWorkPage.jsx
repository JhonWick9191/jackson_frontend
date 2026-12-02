import SeoHead from '../components/SeoHead';

export default function OurWorkPage() {
  return (
    <>
      <SeoHead
        title="Our Work"
        description="Browse completed event productions, LED stage installations, corporate conferences, wedding sound & lighting rigs, and print branding."
        canonicalPath="/our-work"
      />
      <section style={{ minHeight: '60vh' }} aria-label="Our Work" />
    </>
  );
}
