interface HeaderProfileProps {
  onScrollToProjects?: () => void;
  onScrollToContact?: () => void;
}

export function HeaderProfile({}: HeaderProfileProps) {
  return (
    <header id="header-profile" className="pt-14 pb-6 sm:pt-20 sm:pb-8 relative">
      {/* Ambient subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-[#335C67]/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Foto e a fianco Nome e Cognome, sotto la scritta Game Programmer */}
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 md:gap-10">
          
          {/* Foto */}
          <div className="relative shrink-0">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-2xl overflow-hidden border-2 border-[#335C67] bg-[#22383E] shadow-lg">
              <img
                src="/GiuliaCeretto-portfolio/images/FotoSorridente.JPG"
                alt="Giulia Ceretto Giannone"
                className="w-full h-full object-cover object-[49%_47%] scale-150 origin-[49%_47%]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* A fianco: Nome e Cognome, sotto la scritta Game Programmer */}
          <div className="text-center sm:text-left space-y-1.5">
            {/* Nome e Cognome */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#22383E] tracking-tight leading-tight">
              Giulia Ceretto Giannone
            </h1>

            {/* Sotto la scritta Game Programmer */}
            <p className="font-mono font-bold text-xl sm:text-2xl text-[#335C67] tracking-wide">
              Game Programmer
            </p>
          </div>

        </div>
      </div>
    </header>
  );
}
