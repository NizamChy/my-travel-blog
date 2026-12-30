export function Hero() {
  return (
    <header className="relative overflow-hidden bg-sky">
      <div className="relative z-10 mx-auto max-w-[90rem] px-5 pt-6 sm:px-10">
        <img src="/signature.webp" alt="Nizam" width="347" height="120" className="h-9 w-auto sm:h-11" />
        <h1
          tabIndex={-1}
          className="outline-none wide mt-6 max-w-[14ch] text-[clamp(2.6rem,7.4vw,6.5rem)] leading-[0.95] font-extrabold tracking-tight text-balance"
        >
          From the hills to the sea
        </h1>
        <p className="mt-4 max-w-2xl text-xl leading-snug font-medium">
          My travel posts from Bangladesh, in order from north to south.
        </p>
      </div>
      <img
        src="/hero-2048.webp"
        srcSet="/hero-900.webp 900w, /hero-2048.webp 2048w"
        sizes="100vw"
        width="2048"
        height="1536"
        fetchPriority="high"
        alt="Nizam from behind with open arms, facing a tea garden and forested hills"
        className="-mt-8 h-[27rem] w-full mask-[linear-gradient(to_bottom,transparent,black_12%)] object-cover object-[46%_0%] sm:-mt-[9vw] sm:h-[58vw] sm:max-h-[52rem]"
      />
    </header>
  );
}
