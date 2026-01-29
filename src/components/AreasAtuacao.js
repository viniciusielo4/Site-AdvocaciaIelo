import React from 'react';

const AreasAtuacao = () => {
  const areas = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: "Direito Civil",
      description: "Contratos, responsabilidade civil, indenizações e demais questões cíveis"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: "Direito Imobiliário",
      description: "Compra e venda, locação, usucapião, regularização de imóveis e questões condominiais"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Direito Sucessório",
      description: "Inventário, testamentos, planejamento sucessório e partilha de bens"
    }
  ];

  const diferenciais = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "Atendimento individualizado",
      description: "Cada caso é tratado com atenção exclusiva às suas necessidades"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: "Comunicação clara e acessível",
      description: "Linguagem simples e objetiva para que você compreenda cada etapa"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Atuação firme e ética",
      description: "Postura profissional irrepreensível na defesa dos seus direitos"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Visão estratégica voltada ao resultado",
      description: "Planejamento cuidadoso focado em alcançar os melhores resultados"
    }
  ];

  return (
    <section id="areas" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-[#6B1D3C] uppercase tracking-wider text-sm font-semibold">
            Áreas de Atuação
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Advocacia Comprometida com Seus Direitos
          </h2>
          <div className="h-1 w-20 bg-[#6B1D3C] mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 leading-relaxed">
            <strong className="text-[#6B1D3C]">Advogada com atuação firme e comprometida na defesa dos direitos de pessoas físicas e jurídicas.</strong>
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            Com ampla experiência em Direito Civil, Imobiliário e Sucessório, a Dra. Ana Claudia oferece 
            <strong className="text-[#6B1D3C]"> consultoria estratégica, linguagem acessível e atendimento humanizado</strong>.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            Reconhecida pela <strong className="text-[#6B1D3C]">postura ética, técnica refinada e dedicação aos resultados</strong>.
          </p>
        </div>

        {/* Áreas de Atuação Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {areas.map((area, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#6B1D3C]"
            >
              <div className="bg-[#6B1D3C]/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <div className="text-[#6B1D3C]">
                  {area.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {area.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        {/* Diferenciais Section */}
        <div className="bg-gradient-to-br from-[#6B1D3C] to-[#8B2D4C] rounded-3xl p-12 shadow-2xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Por Que Escolher a Dra. Ana Claudia Ielo
            </h3>
            <div className="h-1 w-20 bg-white/80 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {diferenciais.map((item, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-white rounded-lg p-3 flex-shrink-0">
                    <div className="text-[#6B1D3C]">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-white/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <a 
              href="#contato" 
              className="inline-flex items-center gap-2 bg-white text-[#6B1D3C] px-10 py-5 rounded-lg hover:bg-gray-100 transition-all font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Agende sua Consulta Jurídica
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 text-lg">
            Tem dúvidas sobre qual área atende melhor sua necessidade?
          </p>
          <p className="text-gray-600 text-lg mt-2">
            Entre em contato e receba uma orientação personalizada.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AreasAtuacao;