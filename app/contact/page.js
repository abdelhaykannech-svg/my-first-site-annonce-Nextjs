import ContactForm from "../components/ContactForm/ContactForm";


export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Contactez-<span className="text-primary">nous</span></h1>
        
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Section Informations */}
          <div className="space-y-6">
            <img 
              src="https://img.freepik.com/psd-gratuit/contactez-nous-illustration-etiquette_23-2151600822.jpg?semt=ais_hybrid&w=740&q=80" 
              alt="Contact" 
              className="rounded-xl shadow-md w-full h-64 object-cover"
            />
            <div className="space-y-4 font-sans">
              <h2 className="text-2xl font-bold text-gray-900">Nos coordonnées</h2>
              <p className="flex items-center text-gray-600">
                <span className="mr-3">📍</span> 123 Rue du Commerce, 75001 Paris
              </p>
              <p className="flex items-center text-gray-600">
                <span className="mr-3">📞</span> +216 71 000 000 (8 chiffres)
              </p>
              <p className="flex items-center text-gray-600">
                <span className="mr-3">✉️</span> contact@monannonce.fr
              </p>
            </div>
          </div>

          {/* Section Formulaire */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
