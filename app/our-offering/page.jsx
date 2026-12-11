import React from "react";

export const metadata = {
  title: "Our Offering | Trivantage Capital",
  description:
    "Curated portfolios and disciplined execution — explore Trivantage Capital's investment offerings.",
  alternates: { canonical: "/our-offering" },
};

const Page = () => {
  return (
    <main id="main-content" className="flex-1">
      
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16">
        <h1 className="serif-heading text-primary text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.1] mb-4 sm:mb-6 font-normal !font-serif">
          Curated Portfolio.<br />Disciplined Execution.
        </h1>

        <div className="h-[1px] w-24 bg-primary/20 mb-6 sm:mb-8"></div>

        <p className="text-base sm:text-lg md:text-xl text-primary/80 max-w-[800px] leading-relaxed mb-6 sm:mb-8 font-medium">
          Portfolio shaped by learning, guided by quality, and built for compounding.
        </p>

        <p className="text-sm sm:text-base text-primary max-w-[800px] leading-relaxed font-light">
          Each discretionary investment approach reflects our research depth and sectoral insights,
          translating conviction into opportunity. With a clear focus on growth, governance, and
          alignment, we build portfolios that convert insight into sustainable compounding.
        </p>
      </section>

      {/* Offerings Sections */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pb-16 sm:pb-20 md:pb-24">

        {/* Edge Portfolio */}
        <section id="edge-portfolio" className="mb-16 sm:mb-20 md:mb-24">
          <div className="group flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-16 items-start">
            
            <div className="w-full md:w-1/2 aspect-[4/3] rounded overflow-hidden bg-background-light relative">
              <div
                className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDrp5105VKpD3fY8oS6ZMr3VDILMxiFzcmBHJgWv5TWRUs_2USgnOOPoqQT3LalOD56Ryu7MgG0cO2eRUlWVe0_Rmk9f9y_453YLPPO75RtuYPnpD80LPPVsHIM_ebCXYmIV_wBFpnZygUzDzgvq1BWBoJr4hT0CTppxWaziAUj-YipTwa_3wcC2j39urWSYyjBeWFqMHHqSAzU5fpOyAHd0G_uqjbMWPr6sNzSg2BNPV5N2Ouq_xax_8ZSOWyQr2VlTIqS-BtGm3U')",
                }}
              ></div>
            </div>

            <div className="w-full md:w-1/2">
              <h2 className="serif-heading text-3xl font-bold text-primary mb-2 !font-serif">
                Trivantage Capital Edge Portfolio
              </h2>

              <p className="serif-heading text-xl font-bold mb-6 !font-serif" style={{ color: '#a17a2e' }}>
                Anchored Boldness
              </p>

              <div className="text-primary leading-relaxed font-light space-y-4">
                <p>
                  Focuses on identifying businesses with strong competitive moats,
                  scalable business models, and robust governance standards, thus{" "}
                  <strong className="font-semibold text-primary">anchoring the portfolio in quality</strong>{" "}
                  while leaving{" "}
                  <strong className="font-semibold text-primary">room for bold, high-conviction ideas</strong>.
                </p>

                <p>
                  The investment approach combines deep fundamental research with
                  disciplined risk management to select companies that demonstrate
                  sustainable earnings growth, prudent capital allocation, and the
                  ability to navigate market cycles.
                </p>

                <p>
                  By emphasizing quality and durability of business models, while
                  remaining bold enough to back asymmetric opportunities with
                  discipline, the portfolio is positioned to generate superior
                  risk-adjusted returns and participate meaningfully in India's
                  long-term growth story.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Emerging Leaders Portfolio */}
        <section id="emerging-leaders">
          <div className="group flex flex-col md:flex-row-reverse gap-6 sm:gap-8 lg:gap-16 items-start">

            <div className="w-full md:w-1/2 aspect-[4/3] rounded overflow-hidden bg-background-light relative">
              <div
                className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                style={{
                  backgroundImage: "url('/offerings/emerging-leaders.png')",
                }}
              ></div>
            </div>

            <div className="w-full md:w-1/2">
              <h2 className="serif-heading text-3xl font-bold text-primary mb-2 !font-serif">
                Trivantage Capital Emerging Leaders Portfolio
              </h2>

              <p className="serif-heading text-xl font-bold mb-6 !font-serif" style={{ color: '#a17a2e' }}>
                Investing Ahead of the Leadership Curve
              </p>

              <div className="text-primary leading-relaxed font-light space-y-4">
                <p>
                  We look for promising small and mid-sized businesses at an
                  inflection point, where they are ready to take the next step
                  towards industry leadership.
                </p>

                <p>
                  The portfolio backs companies that benefit from long-term
                  industry shifts, bring fresh ideas to their markets, and have
                  room to scale, supported by strong execution and sound
                  governance. Through fundamental research and disciplined risk
                  management, we seek to understand what sets these businesses
                  apart before their potential is widely recognised. By investing
                  early, while remaining mindful of valuations and business risks,
                  we aim to capture their long-term growth.
                </p>
              </div>
            </div>

          </div>
        </section>

         <a
              href="/invest"
              className="bg-primary text-white px-5 py-2.5 hover:opacity-90 transition-all text-[11px] font-semibold uppercase tracking-widest mt-10 sm:mt-12 md:mt-[50px] flex items-center gap-2 w-fit justify-center mx-auto"
            >
              Invest With Us
            </a>

        <p className="text-sm sm:text-base text-primary leading-relaxed font-semibold text-center mx-auto mt-10 sm:mt-12 max-w-[800px]">
          Investors have an option to invest directly in the PMS, without
          intermediation of persons engaged in distribution services
        </p>

      </div>
    </main>
  );
};

export default Page;