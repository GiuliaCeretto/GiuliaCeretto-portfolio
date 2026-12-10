interface AboutCVBoxProps {
  onOpenCVModal?: () => void;
}

export function AboutCVBox({}: AboutCVBoxProps) {
  return (
    <section id="about-cv" className="py-6 sm:py-8 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Il Riquadro con le info su di me */}
        <div className="rounded-3xl bg-[#22383E] border border-[#335C67] p-6 sm:p-8 md:p-10 shadow-lg shadow-[#22383E]/10">
          
          <div className="space-y-4 text-sm sm:text-base text-white leading-relaxed font-sans font-normal">
            <p>
              Hi! I am a Master's student in Cinema and New Media Engineering with a background in Computer Engineering.
            </p>
            <p>
              I am passionate about everything at the intersection of technology, creativity, and interactivity, and over the past few years, I have focused primarily on game development and interactive media. During my Master's studies, I had the opportunity to collaborate on numerous team projects, experimenting with different tools and development workflows.
            </p>
            <p>
              For one year, I was part of the Level Up Lab student team, where I worked as a programmer designing and building video game prototypes.
            </p>
            <p>
              I am currently working on my Master's thesis, dedicated to video game accessibility for blind players.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
