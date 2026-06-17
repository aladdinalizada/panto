export default function Hero() {
  return (
    <section className="bg-[url('/images/hero.png')] bg-cover bg-center min-h-screen flex pt-53 justify-center">
      <div className="text-center text-white max-w-[890px]">
        <h2 className="text-7xl font-bold pb-5">Make your interior more minimalistic & modern</h2>
        <p className="text-2xl font-normal text-white/80 max-w-[600px] mx-auto pb-10">Turn your room with panto into a lot more minimalist and modern with ease and speed</p>

        <input type="search" className="w-sm bg-white/15 px-5 py-3.5 rounded-2xl border border-white focus:outline-none " placeholder="Search furniture..." />
      </div>
    </section>
  );
}
