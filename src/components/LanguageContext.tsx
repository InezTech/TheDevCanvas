'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'de' | 'fr' | 'nl' | 'it';

type Translations = {
  [key in Language]: {
    status: string;
    hero_title: string;
    hero_p1: string;
    hero_p2: string;
    get_in_touch: string;
    projects_title: string;
    projects_subtitle: string;
    view_demo: string;
    agency_title: string;
    agency_desc: string;
    recruiter_title: string;
    recruiter_p1: string;
    recruiter_p2: string;
    aws_status: string;
    location: string;
    footer_copy: string;
    footer_infra: string;
    footer_uptime: string;
    footer_security: string;
    projects: Array<{
      name: string;
      description: string;
      link: string;
      tags: string[];
    }>;
  }
};

export const translations: Translations = {
  en: {
    status: "System Status: Architecting",
    hero_title: "The next version of this portfolio is being engineered — not just designed.",
    hero_p1: "I am currently rebuilding my primary portfolio on AWS using a cloud-native architecture. This isn't about moving files to a bucket; it's about implementing enterprise-grade scalability, automated CI/CD pipelines, and infrastructure-as-code principles from the ground up.",
    hero_p2: "While the new system is being deployed, this page serves as a strategic checkpoint—providing immediate visibility into my existing work and technical mindset. I prioritize building things properly over building them quickly.",
    get_in_touch: "Get in touch",
    projects_title: "Selected Web Projects",
    projects_subtitle: "These projects represent production-ready web work created prior to my AWS migration. Hosted on Netlify, they demonstrate my core competencies in frontend engineering and practical implementation.",
    view_demo: "View Demo",
    agency_title: "Inez Tech | Founder & Lead Developer",
    agency_desc: "Beyond my academic and corporate pursuits, I lead Inez Tech, a boutique web development agency focused on delivering high-performance digital solutions. This agency serves as my laboratory for testing new frontend patterns and client-focused architectures.",
    recruiter_title: "Have I sparked your interest?",
    recruiter_p1: "Building this portfolio was less about showcasing features and more about learning new tools with which the tech world is evolving. From choosing infrastructure to organizing code, each step was a chance to think about maintainability and real-world constraints. I'm drawn to projects where thoughtful foundations matter as much as what's visible on the surface.",
    recruiter_p2: "Have I sparked your interest?",
    aws_status: "AWS Certified Cloud Practitioner (In Progress)",
    location: "LOC: Global / Remote",
    footer_copy: "Architected with intention.",
    footer_infra: "Infrastructure Log",
    footer_uptime: "SLA / Uptime",
    footer_security: "Security Policy",
    projects: [
      {
        name: "Modular Realty (Housale)",
        description: "Experience the future of property browsing with a sleek, modern real estate platform designed for seamless discovery. Housale redefines the search for luxury living, offering an intuitive interface that connects discerning buyers with high-end modular and contemporary homes.",
        link: "https://modular-realty.netlify.app",
        tags: ["Frontend Engineering", "UI/UX", "Netlify"]
      },
      {
        name: "Blühende Domizile (Immobilien AI)",
        description: "Where luxury living meets nature's tranquility. Blühende Domizile specializes in premium garden real estate in Bonn, providing an AI-enhanced boutique experience for clients seeking exclusive sanctuaries where 'gardens become dreams.'",
        link: "https://immobilienai.netlify.app",
        tags: ["AI Integration", "Boutique Experience", "Bonn"]
      },
      {
        name: "ZM-EATS",
        description: "Elevate your palate with a premier fine-dining experience in the heart of Bonn. ZM-EATS blends culinary artistry with local elegance, offering a sophisticated atmosphere and a menu crafted for those who demand excellence in every bite.",
        link: "https://zm-eats.netlify.app",
        tags: ["Hospitality", "Design Excellence", "Bonn"]
      },
      {
        name: "Elite Sicherheitsschulung",
        description: "The gold standard in professional safety training. Boasting a 98% pass rate and VdS-certified excellence, Elite Sicherheit provides industry-leading fire safety and security certifications trusted by Fortune 500 giants like Daimler and BMW.",
        link: "https://elite-firetrainingsim.netlify.app",
        tags: ["Safety Training", "VdS-Certified", "Enterprise"]
      },
      {
        name: "Mercedes-Benz Restaurant",
        description: "Engineering culinary excellence where automotive precision meets gastronomic artistry. Located in the heart of Berlin, this flagship dining destination offers a Michelin-caliber journey that lives by the brand's iconic promise: 'The Best or Nothing.'",
        link: "https://transcendent-crostata-50df8b.netlify.app",
        tags: ["Michelin-Caliber", "Automotive Luxury", "Berlin"]
      }
    ]
  },
  de: {
    status: "Systemstatus: Architekturphase",
    hero_title: "Die nächste Version dieses Portfolios wird technisch entwickelt – nicht nur gestaltet.",
    hero_p1: "Ich baue derzeit mein primäres Portfolio auf AWS mit einer cloud-nativen Architektur neu auf. Es geht nicht nur darum, Dateien in einen Bucket zu verschieben; es geht darum, Skalierbarkeit auf Enterprise-Niveau, automatisierte CI/CD-Pipelines und Infrastructure-as-Code-Prinzipien von Grund auf zu implementieren.",
    hero_p2: "Während das neue System bereitgestellt wird, dient diese Seite als strategischer Checkpoint, der sofortigen Einblick in meine bestehende Arbeit und meine technische Denkweise bietet. Ich lege Wert darauf, Dinge richtig zu bauen, statt schnell.",
    get_in_touch: "Kontakt aufnehmen",
    projects_title: "Ausgewählte Webprojekte",
    projects_subtitle: "Diese Projekte repräsentieren produktionsreife Webarbeiten, die vor meiner AWS-Migration erstellt wurden. Sie werden auf Netlify gehostet und demonstrieren meine Kernkompetenzen in der Frontend-Entwicklung.",
    view_demo: "Demo ansehen",
    agency_title: "Inez Tech | Gründer & Lead-Entwickler",
    agency_desc: "Neben meinen akademischen und unternehmerischen Aktivitäten leite ich Inez Tech, eine Boutique-Webentwicklungsagentur, die sich auf die Bereitstellung von hochleistungsfähigen digitalen Lösungen konzentriert.",
    recruiter_title: "Habe ich dein Interesse geweckt?",
    recruiter_p1: "Der Wechsel dieses Portfolios zu AWS ist nicht nur eine Änderung des Hostings; es ist ein Beweis für mein Engagement beim Aufbau wartbarer, skalierbarer Systeme. Ich priorisiere architektonische Integrität vor oberflächlicher Geschwindigkeit.",
    recruiter_p2: "Habe ich dein Interesse geweckt?",
    aws_status: "AWS Certified Cloud Practitioner (In Arbeit)",
    location: "Ort: Global / Remote",
    footer_copy: "Mit Absicht entworfen.",
    footer_infra: "Infrastruktur-Log",
    footer_uptime: "SLA / Verfügbarkeit",
    footer_security: "Sicherheitsrichtlinie",
    projects: [
      {
        name: "Modular Realty (Housale)",
        description: "Erleben Sie die Zukunft der Immobiliensuche mit einer eleganten, modernen Immobilienplattform für nahtloses Entdecken. Housale definiert die Suche nach luxuriösem Wohnen neu und bietet eine intuitive Oberfläche, die anspruchsvolle Käufer mit hochwertigen modularen und zeitgenössischen Häusern verbindet.",
        link: "https://modular-realty.netlify.app",
        tags: ["Frontend-Entwicklung", "UI/UX", "Netlify"]
      },
      {
        name: "Blühende Domizile (Immobilien AI)",
        description: "Wo luxuriöses Wohnen auf die Ruhe der Natur trifft. Blühende Domizile spezialisiert sich auf Premium-Garten-Immobilien in Bonn und bietet ein KI-gestütztes Boutique-Erlebnis für Kunden, die exklusive Rückzugsorte suchen, wo 'Gärten zu Träumen werden.'",
        link: "https://immobilienai.netlify.app",
        tags: ["KI-Integration", "Boutique-Erlebnis", "Bonn"]
      },
      {
        name: "ZM-EATS",
        description: "Verfeinern Sie Ihren Gaumen mit einem erstklassigen Fine-Dining-Erlebnis im Herzen von Bonn. ZM-EATS verbindet kulinarische Kunst mit lokaler Eleganz und bietet eine anspruchsvolle Atmosphäre und ein Menü für diejenigen, die Exzellenz in jedem Bissen verlangen.",
        link: "https://zm-eats.netlify.app",
        tags: ["Gastronomie", "Design-Exzellenz", "Bonn"]
      },
      {
        name: "Elite Sicherheitsschulung",
        description: "Der Goldstandard in professioneller Sicherheitsschulung. Mit einer Bestehensquote von 98% und VdS-zertifizierter Exzellenz bietet Elite Sicherheit branchenführende Brandschutz- und Sicherheitszertifizierungen, denen Fortune-500-Riesen wie Daimler und BMW vertrauen.",
        link: "https://elite-firetrainingsim.netlify.app",
        tags: ["Sicherheitstraining", "VdS-Zertifiziert", "Unternehmen"]
      },
      {
        name: "Mercedes-Benz Restaurant",
        description: "Kulinarische Exzellenz entwickeln, wo automobile Präzision auf gastronomische Kunst trifft. Im Herzen von Berlin gelegen, bietet dieses Flaggschiff-Restaurant eine Michelin-Reise, die dem ikonischen Versprechen der Marke entspricht: 'Das Beste oder nichts.'",
        link: "https://transcendent-crostata-50df8b.netlify.app",
        tags: ["Michelin-Kaliber", "Automobiler Luxus", "Berlin"]
      }
    ]
  },
  fr: {
    status: "État du système : Architecture",
    hero_title: "La prochaine version de ce portfolio est en cours d'ingénierie — pas seulement de conception.",
    hero_p1: "Je reconstruis actuellement mon portfolio principal sur AWS en utilisant une architecture cloud-native. Il ne s'agit pas de déplacer des fichiers vers un bucket ; il s'agit de mettre en œuvre une évolutivité de niveau entreprise, des pipelines CI/CD automatisés et des principes d'infrastructure-as-code dès le départ.",
    hero_p2: "Pendant le déploiement du nouveau système, cette page sert de point de contrôle stratégique, offrant une visibilité immédiate sur mon travail existant et mon approche technique. Je privilégie la construction correcte à la construction rapide.",
    get_in_touch: "Contactez-moi",
    projects_title: "Projets Web Sélectionnés",
    projects_subtitle: "Ces projets représentent un travail web prêt pour la production créé avant ma migration vers AWS. Hébergés sur Netlify, ils démontrent mes compétences fondamentales en ingénierie frontend.",
    view_demo: "Voir la démo",
    agency_title: "Inez Tech | Fondateur & Développeur Principal",
    agency_desc: "Au-delà de mes activités académiques et professionnelles, je dirige Inez Tech, une agence de développement web spécialisée dans les solutions numériques haute performance.",
    recruiter_title: "Ai-je piqué votre intérêt?",
    recruiter_p1: "La transition de ce portfolio vers AWS n'est pas seulement un changement d'hébergement ; c'est une démonstration de mon engagement à construire des systèmes maintenables et évolutifs.",
    recruiter_p2: "Ai-je piqué votre intérêt?",
    aws_status: "AWS Certified Cloud Practitioner (En cours)",
    location: "LOC : Mondial / Distanciel",
    footer_copy: "Architecturé avec intention.",
    footer_infra: "Journal d'infrastructure",
    footer_uptime: "SLA / Disponibilité",
    footer_security: "Politique de sécurité",
    projects: [
      {
        name: "Modular Realty (Housale)",
        description: "Découvrez l'avenir de la recherche immobilière avec une plateforme élégante et moderne conçue pour une découverte fluide. Housale redéfinit la recherche de luxe en offrant une interface intuitive qui connecte les acheteurs exigeants avec des maisons modulaires et contemporaines haut de gamme.",
        link: "https://modular-realty.netlify.app",
        tags: ["Ingénierie Frontend", "UI/UX", "Netlify"]
      },
      {
        name: "Blühende Domizile (Immobilien AI)",
        description: "Où le luxe rencontre la tranquillité de la nature. Blühende Domizile se spécialise dans l'immobilier de jardin premium à Bonn, offrant une expérience boutique améliorée par l'IA pour les clients recherchant des sanctuaires exclusifs où 'les jardins deviennent des rêves.'",
        link: "https://immobilienai.netlify.app",
        tags: ["Intégration IA", "Expérience Boutique", "Bonn"]
      },
      {
        name: "ZM-EATS",
        description: "Élevez votre palais avec une expérience gastronomique de premier ordre au cœur de Bonn. ZM-EATS mélange l'art culinaire avec l'élégance locale, offrant une atmosphère sophistiquée et un menu conçu pour ceux qui exigent l'excellence à chaque bouchée.",
        link: "https://zm-eats.netlify.app",
        tags: ["Hôtellerie", "Excellence Design", "Bonn"]
      },
      {
        name: "Elite Sicherheitsschulung",
        description: "La référence en formation professionnelle de sécurité. Avec un taux de réussite de 98% et une excellence certifiée VdS, Elite Sicherheit fournit des certifications de sécurité incendie de premier plan auxquelles font confiance des géants du Fortune 500 comme Daimler et BMW.",
        link: "https://elite-firetrainingsim.netlify.app",
        tags: ["Formation Sécurité", "Certifié VdS", "Entreprise"]
      },
      {
        name: "Mercedes-Benz Restaurant",
        description: "Ingénierie de l'excellence culinaire où la précision automobile rencontre l'art gastronomique. Situé au cœur de Berlin, ce restaurant phare offre un voyage de calibre Michelin qui respecte la promesse iconique de la marque : 'Le meilleur ou rien.'",
        link: "https://transcendent-crostata-50df8b.netlify.app",
        tags: ["Calibre Michelin", "Luxe Automobile", "Berlin"]
      }
    ]
  },
  nl: {
    status: "Systeemstatus: Architectuur",
    hero_title: "De volgende versie van dit portfolio wordt technisch ontwikkeld — niet alleen ontworpen.",
    hero_p1: "Ik herbouw momenteel mijn primaire portfolio op AWS met behulp van een cloud-native architectuur. Het gaat niet om het verplaatsen van bestanden naar een bucket; het gaat om het implementeren van schaalbaarheid op ondernemingsniveau, geautomatiseerde CI/CD-pipelines en infrastructure-as-code principes vanaf de basis.",
    hero_p2: "Terwijl het nieuwe systeem wordt uitgerold, dient deze pagina als een strategisch checkpoint dat onmiddellijk inzicht geeft in mijn bestaande werk en technische denkwijze. Ik geef de voorkeur aan dingen correct bouwen boven snel bouwen.",
    get_in_touch: "Neem contact op",
    projects_title: "Geselecteerde Webprojecten",
    projects_subtitle: "Deze projecten vertegenwoordigen productierijp webwerk dat is gemaakt vóór mijn AWS-migratie. Gehost op Netlify, demonstreren ze mijn kerncompetenties in frontend engineering.",
    view_demo: "Bekijk demo",
    agency_title: "Inez Tech | Oprichter & Lead Developer",
    agency_desc: "Naast mijn academische en zakelijke bezigheden leid ik Inez Tech, een boetiek webontwikkelingsbureau gericht op het leveren van hoogwaardige digitale oplossingen.",
    recruiter_title: "Heb ik je interesse gewekt?",
    recruiter_p1: "De overgang van dit portfolio naar AWS is niet alleen een verandering van hosting; het is een demonstratie van mijn toewijding aan het bouwen van onderhoudbare, schaalbare systemen.",
    recruiter_p2: "Heb ik je interesse gewekt?",
    aws_status: "AWS Certified Cloud Practitioner (In uitvoering)",
    location: "LOC: Wereldwijd / Extern",
    footer_copy: "Gearchitecteerd met intentie.",
    footer_infra: "Infrastructuurlogboek",
    footer_uptime: "SLA / Uptime",
    footer_security: "Beveiligingsbeleid",
    projects: [
      {
        name: "Modular Realty (Housale)",
        description: "Ervaar de toekomst van vastgoed browsen met een strak, modern vastgoedplatform ontworpen voor naadloze ontdekking. Housale herdefinieert de zoektocht naar luxe wonen en biedt een intuïtieve interface die veeleisende kopers verbindt met hoogwaardige modulaire en eigentijdse woningen.",
        link: "https://modular-realty.netlify.app",
        tags: ["Frontend Engineering", "UI/UX", "Netlify"]
      },
      {
        name: "Blühende Domizile (Immobilien AI)",
        description: "Waar luxe wonen de rust van de natuur ontmoet. Blühende Domizile is gespecialiseerd in premium tuin vastgoed in Bonn en biedt een AI-versterkte boutique-ervaring voor klanten die exclusieve toevluchtsoorden zoeken waar 'tuinen dromen worden.'",
        link: "https://immobilienai.netlify.app",
        tags: ["AI-Integratie", "Boutique Ervaring", "Bonn"]
      },
      {
        name: "ZM-EATS",
        description: "Verheef uw smaakpapillen met een eersteklas fine-dining ervaring in het hart van Bonn. ZM-EATS combineert culinaire kunst met lokale elegantie en biedt een verfijnde sfeer en een menu voor degenen die uitmuntendheid in elke hap eisen.",
        link: "https://zm-eats.netlify.app",
        tags: ["Horeca", "Design Excellence", "Bonn"]
      },
      {
        name: "Elite Sicherheitsschulung",
        description: "De gouden standaard in professionele veiligheidstraining. Met een slagingspercentage van 98% en VdS-gecertificeerde uitmuntendheid biedt Elite Sicherheit toonaangevende brandveiligheids- en beveiligingscertificeringen waar Fortune 500-giganten zoals Daimler en BMW op vertrouwen.",
        link: "https://elite-firetrainingsim.netlify.app",
        tags: ["Veiligheidstraining", "VdS-Gecertificeerd", "Bedrijf"]
      },
      {
        name: "Mercedes-Benz Restaurant",
        description: "Culinaire uitmuntendheid ontwikkelen waar automobiel precisie gastronomische kunst ontmoet. Gelegen in het hart van Berlijn biedt deze vlaggenschip eetbestemming een Michelin-kaliber reis die leeft volgens de iconische belofte van het merk: 'Het beste of niets.'",
        link: "https://transcendent-crostata-50df8b.netlify.app",
        tags: ["Michelin-Kaliber", "Automobiele Luxe", "Berlijn"]
      }
    ]
  },
  it: {
    status: "Stato del sistema: Architettura",
    hero_title: "La prossima versione di questo portfolio è in fase di progettazione ingegneristica — non solo grafica.",
    hero_p1: "Attualmente sto ricostruendo il mio portfolio principale su AWS utilizzando un'architettura cloud-native. Non si tratta di spostare file in un bucket; si tratta di implementare scalabilità di livello enterprise, pipeline CI/CD automatizzate e principi di infrastructure-as-code fin dalle fondamenta.",
    hero_p2: "Mentre il nuovo sistema viene distribuito, questa pagina funge da checkpoint strategico, fornendo visibilità immediata sul mio lavoro esistente e sulla mia mentalità tecnica. Do priorità alla costruzione corretta rispetto a quella veloce.",
    get_in_touch: "Mettiti in contatto",
    projects_title: "Progetti Web Selezionati",
    projects_subtitle: "Questi progetti rappresentano lavori web pronti per la produzione creati prima della mia migrazione ad AWS. Ospitati su Netlify, dimostrano le mie competenze principali nell'ingegneria frontend.",
    view_demo: "Visualizza Demo",
    agency_title: "Inez Tech | Fondatore & Lead Developer",
    agency_desc: "Oltre ai miei impegni accademici e aziendali, guido Inez Tech, un'agenzia di sviluppo web boutique focalizzata sulla fornitura di soluzioni digitali ad alte prestazioni.",
    recruiter_title: "Ho acceso il tuo interesse?",
    recruiter_p1: "La transizione di questo portfolio su AWS non è solo un cambio di hosting; è una dimostrazione del mio impegno nella costruzione di sistemi manutenibili e scalabili.",
    recruiter_p2: "Ho acceso il tuo interesse?",
    aws_status: "AWS Certified Cloud Practitioner (In corso)",
    location: "LOC: Globale / Remoto",
    footer_copy: "Architettato con intenzione.",
    footer_infra: "Log dell'infrastruttura",
    footer_uptime: "SLA / Disponibilità",
    footer_security: "Politica di sicurezza",
    projects: [
      {
        name: "Modular Realty (Housale)",
        description: "Sperimenta il futuro della ricerca immobiliare con una piattaforma elegante e moderna progettata per una scoperta senza soluzione di continuità. Housale ridefinisce la ricerca di abitazioni di lusso, offrendo un'interfaccia intuitiva che connette acquirenti esigenti con case modulari e contemporanee di alta gamma.",
        link: "https://modular-realty.netlify.app",
        tags: ["Ingegneria Frontend", "UI/UX", "Netlify"]
      },
      {
        name: "Blühende Domizile (Immobilien AI)",
        description: "Dove la vita di lusso incontra la tranquillità della natura. Blühende Domizile si specializza in immobili di giardini premium a Bonn, offrendo un'esperienza boutique potenziata dall'IA per clienti che cercano santuari esclusivi dove 'i giardini diventano sogni.'",
        link: "https://immobilienai.netlify.app",
        tags: ["Integrazione IA", "Esperienza Boutique", "Bonn"]
      },
      {
        name: "ZM-EATS",
        description: "Eleva il tuo palato con un'esperienza di alta cucina nel cuore di Bonn. ZM-EATS fonde arte culinaria con eleganza locale, offrendo un'atmosfera sofisticata e un menu creato per coloro che richiedono eccellenza in ogni boccone.",
        link: "https://zm-eats.netlify.app",
        tags: ["Ospitalità", "Eccellenza Design", "Bonn"]
      },
      {
        name: "Elite Sicherheitsschulung",
        description: "Lo standard d'oro nella formazione professionale sulla sicurezza. Con un tasso di superamento del 98% e eccellenza certificata VdS, Elite Sicherheit fornisce certificazioni di sicurezza antincendio leader del settore di cui si fidano giganti Fortune 500 come Daimler e BMW.",
        link: "https://elite-firetrainingsim.netlify.app",
        tags: ["Formazione Sicurezza", "Certificato VdS", "Aziendale"]
      },
      {
        name: "Mercedes-Benz Restaurant",
        description: "Ingegnerizzazione dell'eccellenza culinaria dove la precisione automobilistica incontra l'arte gastronomica. Situato nel cuore di Berlino, questa destinazione gastronomica di punta offre un viaggio di calibro Michelin che vive secondo la promessa iconica del marchio: 'Il meglio o niente.'",
        link: "https://transcendent-crostata-50df8b.netlify.app",
        tags: ["Calibro Michelin", "Lusso Automobilistico", "Berlino"]
      }
    ]
  }
};

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations[Language];
} | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
