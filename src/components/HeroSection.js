import React from 'react';

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen bg-gradient-to-br from-[#6B1D3C] via-[#7B2448] to-[#5B1630] pt-24">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-white space-y-6 order-2 lg:order-1">
            <div className="inline-block">
              <span className="text-sm uppercase tracking-wider text-white/80 font-semibold">
                Advocacia de Excelência
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Ana Claudia Ielo
            </h1>
            
            <div className="h-1 w-24 bg-white/80"></div>
            
            <p className="text-xl md:text-2xl text-white/90 font-light">
              Advocacia comprometida com seus direitos e sua justiça
            </p>
            
            <p className="text-lg text-white/80 leading-relaxed max-w-xl">
              Com anos de experiência e dedicação, oferecemos assessoria jurídica 
              personalizada e de qualidade, sempre priorizando os melhores resultados 
              para nossos clientes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#contato" 
                className="bg-white text-[#6B1D3C] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all font-semibold text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Agende uma Consulta
              </a>
              <a 
                href="#areas" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#6B1D3C] transition-all font-semibold text-center"
              >
                Áreas de Atuação
              </a>
            </div>
            
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 pt-8 border-t border-white/20 mt-8">
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-3 rounded-full">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Telefone</p>
                  <p className="text-white font-medium">(13) 99737-1661</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-3 rounded-full">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Email</p>
                  <p className="text-white font-medium">ieloadvocacia@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
              
              {/* Photo Container */}
              <div className="relative z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl transform rotate-3"></div>
                <div className="relative bg-white p-2 rounded-2xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src="/ana-claudia.jpeg" 
                    alt="Ana Claudia Ielo - Advogada" 
                    className="w-full max-w-md h-auto rounded-xl object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-xl p-4 z-20 transform hover:scale-105 transition-transform">
                <div className="flex items-center gap-3">
                  <div className="bg-[#6B1D3C] p-2 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#6B1D3C] font-bold text-lg">OAB</p>
                    <p className="text-gray-600 text-sm">Registro Profissional</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;