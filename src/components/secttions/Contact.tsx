export function Contact () {
    return (
        <section className="bg-charcoal mt-0 px-12 py-20 grid grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-playfair font-black leading-none tracking-[-3px] mb-6">
            <span className="block text-7xl text-cream">Vamos</span>
            <span className="block text-6xl italic font-normal text-gold">
              Trabalhar
            </span>
          </h2>
          <p className="font-cormorant text-lg font-light text-neutral-400 leading-relaxed max-w-sm">
            Disponível para editoriais, campanhas, lookbooks e colaborações
            criativas em todo o Brasil.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4 border-b border-neutral-800 pb-5">
            <div className="w-10 h-10 border border-neutral-700 rounded-full flex items-center justify-center text-gold text-xs flex-shrink-0">
              @
            </div>
            <div>
              <p className="text-[8px] tracking-[3px] uppercase text-neutral-500 mb-1">
                Instagram
              </p>
              <p className="text-sm text-cream">@nicholas</p>
            </div>
          </div>
          <div className="flex items-center gap-4 border-b border-neutral-800 pb-5">
            <div className="w-10 h-10 border border-neutral-700 rounded-full flex items-center justify-center text-gold text-xs flex-shrink-0">
              ✉
            </div>
            <div>
              <p className="text-[8px] tracking-[3px] uppercase text-neutral-500 mb-1">
                Email
              </p>
              <p className="text-sm text-cream">nicholas@email.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 pb-5">
            <div className="w-10 h-10 border border-neutral-700 rounded-full flex items-center justify-center text-gold text-xs flex-shrink-0">
              📍
            </div>
            <div>
              <p className="text-[8px] tracking-[3px] uppercase text-neutral-500 mb-1">
                Localização
              </p>
              <p className="text-sm text-cream">Rio de Janeiro, Brasil</p>
            </div>
          </div>
        </div>
      </section>
    )
}