import { MapPin, ExternalLink } from "lucide-react";

export function Venue() {
  return (
    <div>
      {/* Map Section */}
      <div className="relative h-64 bg-neutral-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639087073386!2d-122.15063368469205!3d37.48449797981205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbc96de8dc419%3A0x64979e438bf4e3a5!2sFacebook%20HQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Facebook HQ Location"
        />
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-xl shadow-lg">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-purple-500" />
            <span className="font-medium text-neutral-900">Meta Headquarters</span>
          </div>
          <p className="text-sm text-neutral-600 mt-1">1 Hacker Way, Menlo Park, CA</p>
        </div>
      </div>

      {/* Main Venue Info */}
      <div className="max-w-7xl mx-auto py-12 px-6">
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-neutral-900 mb-6">Venue</h1>
          
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 mb-8">
            <p className="text-lg text-neutral-700 mb-4">
              React.js Conf is being held at{" "}
              <a href="https://www.facebook.com" className="text-purple-600 hover:text-purple-700 font-medium">
                Facebook HQ
              </a>{" "}
              in Menlo Park, CA.
            </p>
            <p className="text-neutral-700 mb-4">
              Unless you're a local, we've arranged preferred rooms at{" "}
              <a href="https://www.aloft.com" className="text-purple-600 hover:text-purple-700 font-medium">
                Aloft Silicon Valley
              </a>
              , just across the bridge from the conference.
            </p>
            <p className="text-neutral-700 mb-4">
              Rooms are <span className="line-through">$189 per night</span>{" "}
              <a href="#" className="text-purple-600 hover:text-purple-700 font-medium">
                Click here to book
              </a>{" "}
              (sold-out). We will be running shuttle buses between the hotel and the conference.
            </p>
            <p className="text-neutral-700">
              Please note that Facebook HQ is not accessible by public transport, so if you choose your own
              accommodation we recommend you also organize a car. Also, if you plan to extend your trip, you may
              wish to choose more vibrant accommodation (like SF downtown).
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Facebook Headquarters */}
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="aspect-video bg-neutral-200">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=450&fit=crop"
                alt="Facebook Headquarters"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">Facebook Headquarters</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900">1601 Willow Rd</p>
                    <p className="text-neutral-600">Menlo Park, CA 94025</p>
                    <p className="text-neutral-600">United States</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
                >
                  View on Map
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Accommodation */}
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="aspect-video bg-neutral-200">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=450&fit=crop"
                alt="Accommodation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">Accommodation</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-neutral-900">8200 Gateway Blvd</p>
                    <p className="text-neutral-600">Newark, CA 94560</p>
                    <p className="text-neutral-600">United States</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
                >
                  View on Map
                  <ExternalLink className="w-4 h-4" />
                </a>
                <div className="pt-3">
                  <a
                    href="#"
                    className="text-neutral-400 line-through"
                  >
                    Book
                  </a>
                  <span className="ml-2 text-sm text-red-600 font-medium">(sold-out)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-neutral-100 py-12 px-6 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-neutral-600">
            <a href="#" className="text-purple-600 hover:text-purple-700">
              Code of Conduct
            </a>
          </p>
          <p className="text-sm text-neutral-500 mt-2">© 2026 Facebook Inc.</p>
        </div>
      </div>
    </div>
  );
}
