import { Zap, Target, Sparkles } from 'lucide-react';

const ValueProps = () => {
  const values = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Performance-optimized sites that load in milliseconds. Speed is conversion.',
    },
    {
      icon: Target,
      title: 'Conversion Focused',
      description: 'Every pixel engineered to guide users toward action. Design with purpose.',
    },
    {
      icon: Sparkles,
      title: 'Unforgettable Impact',
      description: 'Memorable experiences that set you apart. Stand out or fade away.',
    },
  ];

  return (
    <section className="relative py-32 px-6 lg:px-12 overflow-hidden bg-[#0F131A]">

      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-[#12151A] border-2 border-[#3a3a3a] transition-all duration-500 hover:border-[#cbb7e8]"
              style={{
                animation: `fadeInUp 0.6s cubic-bezier(0.22, 0.61, 0.36, 1) ${index * 0.2}s forwards`,
                opacity: 0,
              }}
            >


              <div className="relative">
                <div className="mb-6 p-4 w-fit rounded-xl bg-[#12151A] border-2 border-[#cbb7e8]">
                  <value.icon className="w-8 h-8 text-[#cbb7e8]" strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-[#E6EEF6]">
                  {value.title}
                </h3>

                <p className="text-[#BAC8D6] leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default ValueProps;
