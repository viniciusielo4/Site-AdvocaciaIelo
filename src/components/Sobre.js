import React from 'react';

const Sobre = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          
          {/* Content */}
          <div className="space-y-6">
            {/* Section Header */}
            <div className="text-center">
              <span className="text-[#6B1D3C] uppercase tracking-wider text-sm font-semibold">
                Conheça a Advocacia
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
                Sobre Ana Claudia Ielo
              </h2>
              <div className="h-1 w-20 bg-[#6B1D3C] mt-4 mx-auto"></div>
            </div>
            
            {/* Stats Card */}
            <div className="bg-gradient-to-br from-[#6B1D3C] to-[#8B2D4C] rounded-2xl p-8 text-center shadow-xl">
              <div className="flex items-center justify-center gap-6 flex-wrap">
                <div className="bg-white/10 rounded-full p-6">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-white">
                  <p className="text-5xl font-bold">30+</p>
                  <p className="text-xl mt-2">Anos de Experiência</p>
                </div>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-lg text-gray-700 leading-relaxed">
              Atuação na área jurídica há mais de 30 anos, sempre pautada pela 
              <strong className="text-[#6B1D3C]"> ética, excelência e comprometimento</strong>.
            </p>
            
            {/* Education Card */}
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#6B1D3C]">
              <div className="flex items-start gap-4">
                <div className="bg-[#6B1D3C] rounded-lg p-3 mt-1">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Formação Acadêmica</h3>
                  <div className="space-y-2 text-gray-700">
                    <p>
                      <strong className="text-[#6B1D3C]">Graduação:</strong> Direito pela FMU - Faculdades Metropolitanas Unidas (1993)
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Specializations */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#6B1D3C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Especializações
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-4 hover:border-[#6B1D3C] transition-colors">
                  <div className="w-2 h-2 bg-[#6B1D3C] rounded-full"></div>
                  <span className="text-gray-700">Processo Civil</span>
                </div>
                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-4 hover:border-[#6B1D3C] transition-colors">
                  <div className="w-2 h-2 bg-[#6B1D3C] rounded-full"></div>
                  <span className="text-gray-700">Direito das Sucessões</span>
                </div>
                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-4 hover:border-[#6B1D3C] transition-colors">
                  <div className="w-2 h-2 bg-[#6B1D3C] rounded-full"></div>
                  <span className="text-gray-700">Direito Imobiliário <span className="text-[#6B1D3C] text-sm font-semibold"></span></span>
                </div>
              </div>
            </div>
            
            {/* Call to Action */}
            <div className="pt-4">
              <a 
                href="#contato" 
                className="inline-flex items-center gap-2 bg-[#6B1D3C] text-white px-8 py-4 rounded-lg hover:bg-[#8B2D4C] transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Agende uma Consulta
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        {/* Values Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nossos Valores
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Ética */}
            <div className="text-center group">
              <div className="bg-[#6B1D3C]/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#6B1D3C] transition-colors">
                <svg className="w-10 h-10 text-[#6B1D3C] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Ética</h4>
              <p className="text-gray-600">
                Conduta profissional irrepreensível e transparente em todas as relações
              </p>
            </div>
            
            {/* Excelência */}
            <div className="text-center group">
              <div className="bg-[#6B1D3C]/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#6B1D3C] transition-colors">
                <svg className="w-10 h-10 text-[#6B1D3C] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Excelência</h4>
              <p className="text-gray-600">
                Busca constante pela qualidade e aperfeiçoamento profissional
              </p>
            </div>
            
            {/* Comprometimento */}
            <div className="text-center group">
              <div className="bg-[#6B1D3C]/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#6B1D3C] transition-colors">
                <svg className="w-10 h-10 text-[#6B1D3C] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Comprometimento</h4>
              <p className="text-gray-600">
                Dedicação total aos interesses e objetivos de nossos clientes
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;