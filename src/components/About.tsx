import React from 'react';
import { Award, Camera, Heart, Users } from 'lucide-react';

export const About: React.FC = () => {
  const stats = [
    { icon: Camera, value: '500+', label: 'Séances réalisées' },
    { icon: Users, value: '300+', label: 'Clients satisfaits' },
    { icon: Award, value: '10+', label: 'Années d\'expérience' },
    { icon: Heart, value: '100%', label: 'Passion' }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            À propos
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Découvrez l'histoire et la passion derrière chaque cliché
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&h=800&fit=crop"
                alt="Photographe au travail"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-dark p-6 rounded-xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold">10+</p>
              <p className="text-sm font-semibold">Ans d'expertise</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-white">
              Une passion transformée en art
            </h3>
            
            <p className="text-gray-300 leading-relaxed">
              Depuis plus d'une décennie, je capture les moments les plus précieux de la vie. 
              Ce qui a commencé comme une simple passion s'est transformé en une véritable 
              vocation dédiée à immortaliser vos émotions les plus authentiques.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Mon approche se concentre sur la spontanéité et l'émotion pure. Je crois que 
              les meilleures photographies sont celles qui racontent une histoire, capturant 
              l'essence même d'un instant qui ne se reproduira jamais.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Basé à Paris mais travaillant partout en France et à l'international, 
              j'accompagne aussi bien des particuliers pour des moments intimes que des 
              entreprises pour des événements professionnels d'envergure.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <span className="px-4 py-2 bg-dark rounded-full text-primary text-sm font-medium">
                Portrait
              </span>
              <span className="px-4 py-2 bg-dark rounded-full text-primary text-sm font-medium">
                Mariage
              </span>
              <span className="px-4 py-2 bg-dark rounded-full text-primary text-sm font-medium">
                Événementiel
              </span>
              <span className="px-4 py-2 bg-dark rounded-full text-primary text-sm font-medium">
                Commercial
              </span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-dark rounded-xl p-6 text-center hover:bg-gray-800 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 rounded-full mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};