import { aboutText } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="scroll-mt-48 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-base text-gray-700 leading-relaxed">{aboutText}</p>
      </div>
    </section>
  );
}
