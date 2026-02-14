import { ArrowRight, CheckCircle, Target, Users, TrendingUp, Shield, Zap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24 py-2">
            <img 
              src="/Images/logo AI4Y.png" 
              alt="AI4Y Logo" 
              className="h-20 w-auto" 
            />
            <a
              href="#contact"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Contattami
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/Images/AI nice to meetyou.jpg"
            alt="AI nice to meet you"
            className="w-full h-full object-cover"
          />
          {/* Semi-transparent overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>
        
        {/* Content container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              AI Process & AI Project Management
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Vuoi usare l'Intelligenza Artificiale nella tua azienda, ma non sai da dove partire o come farlo davvero?
            </p>
            <p className="text-lg text-white/80 mb-10">
              Ti aiuto a integrare l'AI nei processi e nei prodotti in modo concreto, governato e sostenibile, senza improvvisazioni.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:gap-3 text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              Parliamo del tuo caso
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="/Images/uomo-confuso-davanti-a-frecce-bianche.jpeg"
                alt="Uomo confuso davanti a frecce bianche"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                I problemi che incontro più spesso
              </h2>
              <div className="space-y-5">
                {[
                  "Vogliamo usare l'AI, ma non sappiamo dove abbia senso",
                  "Abbiamo dati, ma non diventano valore",
                  "Il rischio è investire tempo e risorse senza risultati",
                  "Il team è confuso tra tecnologia, hype e vincoli reali"
                ].map((problem, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700 text-lg">{problem}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                La mia soluzione
              </h2>
              <p className="text-2xl font-semibold text-blue-600 mb-6">
                Non parto dalla tecnologia.
              </p>
              <p className="text-xl text-gray-700 mb-8">
                Parto dai processi, dagli obiettivi e dalle persone.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Ti accompagno in un percorso strutturato che porta l'AI a:
              </p>
              <div className="space-y-4">
                {[
                  "Supportare decisioni",
                  "Migliorare efficienza e qualità",
                  "Rendere i prodotti più evolutivi",
                  "Creare valore misurabile"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <p className="text-gray-700 text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="/Images/problem-solving-1.jpg"
                alt="Problem Solving"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Cosa faccio concretamente
            </h2>
            <img
              src="/Images/Human looks at AI agents.jpg"
              alt="Human looks at AI agents"
              className="mx-auto rounded-2xl shadow-xl mt-8 max-w-3xl w-full"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* AI Process Management */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Process Management</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Analisi dei processi aziendali",
                  "Identificazione dei casi d'uso AI reali",
                  "Valutazione costi/benefici",
                  "Roadmap di introduzione graduale"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI Project Management */}
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-600 rounded-lg">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Project Management</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Definizione requisiti AI",
                  "Integrazione con prodotti embedded",
                  "Coordinamento tecnico del progetto",
                  "Supporto all'esecuzione e al team"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            I benefici per la tua azienda
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "Chiarezza", desc: "Su dove usare l'AI e dove no" },
              { icon: Shield, title: "Riduzione del rischio", desc: "Tecnologico e di investimento" },
              { icon: TrendingUp, title: "Progetti governabili", desc: "E scalabili nel tempo" },
              { icon: Users, title: "Allineamento", desc: "Tra business, tecnica e persone" }
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="p-3 bg-blue-100 rounded-lg w-fit mb-4">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Perché lavorare con me
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Background tecnico reale", desc: "Su embedded ed elettronica" },
                  { title: "Esperienza di project management", desc: "E processi consolidati" },
                  { title: "Approccio umano", desc: "E di affiancamento continuo" },
                  { title: "Nessuna vendita", desc: "Di tool o piattaforme" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-xl font-semibold text-blue-600 italic">
                Sono al tuo fianco per costruire competenza, non dipendenza.
              </p>
            </div>
            <div>
              <img
                src="/Images/AI & Human al bar.webp"
                alt="AI & Human al bar"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Training and Growth"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-12">
                Come lavoriamo insieme
              </h2>
              <div className="space-y-6">
                {[
                  "Assessment iniziale",
                  "Definizione roadmap AI",
                  "Avvio del progetto",
                  "Affiancamento operativo",
                  "Consolidamento e autonomia del team"
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-2">
                      <p className="text-lg font-semibold text-gray-900">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Iniziamo</h2>
          <p className="text-xl mb-12 text-blue-100">
            Trasformiamo insieme l'AI in un vantaggio concreto per la tua azienda
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:info@ai4y.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all hover:gap-3 text-lg font-semibold shadow-xl w-full sm:w-auto justify-center"
            >
              Prenota una call conoscitiva
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="mailto:info@ai4y.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all text-lg font-semibold w-full sm:w-auto justify-center"
            >
              Descrivi il tuo contesto
            </a>
          </div>
          <div className="mt-12">
            <img
              src="/Images/contattaci.webp"
              alt="Contattaci"
              className="rounded-2xl shadow-2xl mx-auto max-w-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 text-gray-400 text-center">
        <div className="max-w-7xl mx-auto">
          <img 
            src="/Images/logo AI4Y.png" 
            alt="AI4Y Logo" 
            className="h-8 w-auto mx-auto mb-2" 
          />
          <p>AI Process & AI Project Management</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
