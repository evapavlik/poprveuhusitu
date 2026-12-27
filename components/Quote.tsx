
export default function Quote() {
  return (
    <section className="sekce bg-vinova text-bila">
      <figure className="obsah">
        <blockquote className="text-[clamp(28px,4.2vw,54px)] leading-[1.25] tracking-[-0.01em] max-w-[21em] mb-8 text-balance">
          „Člověk není na světě, aby páchal zlo, nýbrž aby žil dobru, a tak
          naplnil věčný zákon Boží, vládnoucí vesmírem.“
        </blockquote>
        <figcaption className="font-nadpis text-[18px] text-ruzova">
          Karel Farský v kázáních Postila, 1922
        </figcaption>
      </figure>
    </section>
  );
}
