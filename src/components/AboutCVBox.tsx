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
              Hi, I&apos;m Giulia, a game programmer with a Master&apos;s degree in Cinema and New Media Engineering and a background in Computer Engineering.
            </p>
            <p>
              I love working where technology, creativity, and interactivity meet, and I&apos;ve focused on game development and interactive media using Unity and Unreal Engine.
            </p>
            <p>
              For my thesis, in collaboration with Games on a Chair, I developed a Unity package that makes Feed It accessible to blind players through navigation, environmental description, and interaction. I also spent a year as a programmer in the multidisciplinary student team Level Up Lab, building a game prototype in Unreal Engine.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
