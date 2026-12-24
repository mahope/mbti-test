import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privatliv - MBTI Personlighedstest",
  description: "Hvad siden måler, og hvad der sker med dine svar",
};

export default function Privatliv() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 space-y-4 text-gray-700">
        <h1 className="text-3xl font-bold text-indigo-600">Privatliv</h1>
        <h2 className="text-xl font-semibold text-gray-900">Dine svar</h2>
        <p>
          Dine svar og dit resultat bliver i din browser. De sendes ikke til os og forsvinder, når du lukker siden.
        </p>
        <h2 className="text-xl font-semibold text-gray-900">Besøgsstatistik</h2>
        <p>
          Vi tæller besøg med Umami, som vi selv driver på en server i EU. Der sættes ingen cookies. IP-adressen
          bruges til at finde land, region og by, som gemmes i statistikken, og til at skelne besøg inden for samme
          døgn. Selve IP-adressen gemmes ikke i statistikken.
        </p>
        <h2 className="text-xl font-semibold text-gray-900">Hvem står bag</h2>
        <p>
          Mads Holst Jensen, Mahope (CVR 39413892). Skriv til{" "}
          <a href="mailto:mads@mahoje.dk" className="text-indigo-600 underline">
            mads@mahoje.dk
          </a>
          , hvis du har spørgsmål.
        </p>
        <a href="/" className="inline-block text-indigo-600 underline">
          Tilbage til testen
        </a>
      </div>
    </main>
  );
}
