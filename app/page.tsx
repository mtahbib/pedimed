"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  AlertTriangle,
  ChevronRight,
  Info,
  Pill,
  Scale,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useMemo, useState } from "react";

type Med = {
  category: string;
  brand: string;
  generic: string;
  dose: string;
  forms: string[];
  keywords: string[];
};

const meds: Med[] = [
  { category: "Antibiotics & Antivirals", brand: "Adora", generic: "Cefadroxil", dose: "1.25 TSF/10kg BD", forms: ["Syrup"], keywords: ["cefadroxil", "adora", "antibiotic"] },
  { category: "Antibiotics & Antivirals", brand: "Ampexin", generic: "Ampicillin", dose: "1 TSF/10kg QDS (Drops: 10 drops/5kg QDS)", forms: ["Syrup", "Drops"], keywords: ["ampicillin", "ampexin"] },
  { category: "Antibiotics & Antivirals", brand: "Avloquin", generic: "Chloroquine", dose: "1st dose: 2/3 TSF/10kg; Prophylaxis: 1/2 TSF 6hrs later", forms: ["Syrup"], keywords: ["chloroquine", "avloquin", "antimalarial"] },
  { category: "Antibiotics & Antivirals", brand: "Cef-3", generic: "Cefixime", dose: "1/2 TSF/10kg BD (Drops: 15 drops/5kg BD)", forms: ["Syrup", "Drops"], keywords: ["cefixime", "cef-3", "cef3"] },
  { category: "Antibiotics & Antivirals", brand: "Cef-3 Forte", generic: "Cefixime", dose: "Used for Typhoid", forms: ["Syrup"], keywords: ["cefixime", "cef-3 forte", "typhoid"] },
  { category: "Antibiotics & Antivirals", brand: "Ciprocin", generic: "Ciprofloxacin", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["ciprofloxacin", "ciprocin"] },
  { category: "Antibiotics & Antivirals", brand: "Claricin", generic: "Clarithromycin", dose: "2/3 TSF/10kg BD", forms: ["Syrup"], keywords: ["clarithromycin", "claricin"] },
  { category: "Antibiotics & Antivirals", brand: "Cotrim", generic: "Co-trimoxazole", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["co trimoxazole", "cotrim", "cotrimoxazole"] },
  { category: "Antibiotics & Antivirals", brand: "Eromycin", generic: "Erythromycin", dose: "1 TSF/10kg TDS or 2/3 TSF QDS", forms: ["Syrup"], keywords: ["erythromycin", "eromycin"] },
  { category: "Antibiotics & Antivirals", brand: "Fluclox", generic: "Flucloxacillin", dose: "1/2 TSF/10kg QDS", forms: ["Syrup"], keywords: ["flucloxacillin", "fluclox"] },
  { category: "Antibiotics & Antivirals", brand: "Furocef", generic: "Cefuroxime", dose: "1 TSF/10kg BD", forms: ["Syrup"], keywords: ["cefuroxime", "furocef"] },
  { category: "Antibiotics & Antivirals", brand: "Lebac", generic: "Cephradine", dose: "1 TSF/10kg QDS (Drops: 15 drops/5kg QDS)", forms: ["Syrup", "Drops"], keywords: ["cephradine", "lebac"] },
  { category: "Antibiotics & Antivirals", brand: "Levoxin", generic: "Levofloxacin", dose: "1 TSF/10kg OD or 1/2 TSF BD", forms: ["Syrup"], keywords: ["levofloxacin", "levoxin"] },
  { category: "Antibiotics & Antivirals", brand: "Loracef", generic: "Cefaclor", dose: "3/4 TSF/10kg TDS (Drops: 7 drops/5kg TDS)", forms: ["Syrup", "Drops"], keywords: ["cefaclor", "loracef"] },
  { category: "Antibiotics & Antivirals", brand: "Moxacil", generic: "Amoxicillin", dose: "1 TSF/10kg TDS (Drops: 10 drops/5kg TDS)", forms: ["Syrup", "Drops"], keywords: ["amoxicillin", "moxacil"] },
  { category: "Antibiotics & Antivirals", brand: "Moxaclav", generic: "Amox + Clavulanic Acid", dose: "1 TSF/10kg TDS", forms: ["Syrup"], keywords: ["co amoxiclav", "moxaclav", "amoxiclav"] },
  { category: "Antibiotics & Antivirals", brand: "Naligram", generic: "Nalidixic Acid", dose: "1/2 TSF/10kg QDS", forms: ["Syrup"], keywords: ["nalidixic acid", "naligram"] },
  { category: "Antibiotics & Antivirals", brand: "Nintoin", generic: "Nitrofurantoin", dose: "1 TSF/10kg TDS", forms: ["Syrup"], keywords: ["nitrofurantoin", "nintoin"] },
  { category: "Antibiotics & Antivirals", brand: "Open/Penvik", generic: "Phenoxymethyl Penicillin", dose: "1 TSF/10kg QDS", forms: ["Syrup"], keywords: ["penicillin v", "phenoxymethyl penicillin", "penvik", "open"] },
  { category: "Antibiotics & Antivirals", brand: "Virux", generic: "Acyclovir", dose: "1 TSF/10kg QDS or TDS", forms: ["Syrup"], keywords: ["acyclovir", "virux", "antiviral"] },
  { category: "Antibiotics & Antivirals", brand: "Zimax", generic: "Azithromycin", dose: "1/2 TSF/10kg OD", forms: ["Syrup"], keywords: ["azithromycin", "zimax"] },

  { category: "Fever, Pain & Inflammation", brand: "Napa", generic: "Paracetamol", dose: "1.25 TSF/10kg (Drops: 15 drops/5kg or 3 drops/1kg)", forms: ["Syrup", "Drops"], keywords: ["paracetamol", "acetaminophen", "napa"] },
  { category: "Fever, Pain & Inflammation", brand: "Napa Suppo", generic: "Paracetamol", dose: "6 sticks/10kg PR (Check clinical guidelines for frequency)", forms: ["Suppository"], keywords: ["paracetamol", "napa suppo", "suppo"] },
  { category: "Fever, Pain & Inflammation", brand: "Inflam", generic: "Ibuprofen", dose: "1 TSF/10kg TDS or QDS", forms: ["Syrup"], keywords: ["ibuprofen", "inflam"] },
  { category: "Fever, Pain & Inflammation", brand: "Naproxyn", generic: "Naproxen", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["naproxen", "naproxyn"] },
  { category: "Fever, Pain & Inflammation", brand: "Cortan", generic: "Prednisolone", dose: "2 TSF/10kg BD or 4 TSF OD", forms: ["Syrup"], keywords: ["prednisolone", "cortan"] },
  { category: "Fever, Pain & Inflammation", brand: "Deflacort", generic: "Deflazacort", dose: "2.5 TSF/10kg OD", forms: ["Syrup"], keywords: ["deflazacort", "deflacort"] },

  { category: "Gastrointestinal & Digestion", brand: "Algin", generic: "Tiemonium", dose: "1/2 TSF/10kg TDS", forms: ["Syrup"], keywords: ["tiemonium", "algin"] },
  { category: "Gastrointestinal & Digestion", brand: "Avolac", generic: "Lactulose", dose: "<1yr: 1/2 TSF BD; 1-5yr: 1 TSF BD; >5yr: 2 TSF BD", forms: ["Syrup"], keywords: ["lactulose", "avolac"] },
  { category: "Gastrointestinal & Digestion", brand: "Colicon", generic: "Dicycloverine", dose: "1 TSF/10kg TDS", forms: ["Syrup"], keywords: ["dicycloverine", "colicon"] },
  { category: "Gastrointestinal & Digestion", brand: "Emistat", generic: "Ondansetron", dose: "1/3 TSF/10kg TDS", forms: ["Syrup"], keywords: ["ondansetron", "emistat"] },
  { category: "Gastrointestinal & Digestion", brand: "Filmet", generic: "Metronidazole", dose: "1/2 TSF/10kg TDS", forms: ["Syrup"], keywords: ["metronidazole", "filmet"] },
  { category: "Gastrointestinal & Digestion", brand: "Flacol", generic: "Simethicone", dose: "<2yr: 5 drops QDS; 2-12yr: 9 drops QDS", forms: ["Drops"], keywords: ["simethicone", "flacol"] },
  { category: "Gastrointestinal & Digestion", brand: "Neotack", generic: "Ranitidine", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["ranitidine", "neotack"] },
  { category: "Gastrointestinal & Digestion", brand: "Omidon", generic: "Domperidone", dose: "2/3 TSF/10kg TDS or BD", forms: ["Syrup"], keywords: ["domperidone", "omidon"] },
  { category: "Gastrointestinal & Digestion", brand: "Zox", generic: "Nitazoxanide", dose: "1-3yr: 1 TSF BD; 4-11yr: 2 TSF BD", forms: ["Syrup"], keywords: ["nitazoxanide", "zox"] },

  { category: "Cough, Cold & Allergy", brand: "Alatrol", generic: "Cetirizine", dose: "2-6yr: 1 TSF OD; >6yr: 1 TSF BD", forms: ["Syrup"], keywords: ["cetirizine", "alatrol"] },
  { category: "Cough, Cold & Allergy", brand: "Ambrox", generic: "Ambroxol", dose: "1-5yr: 1/2 TSF BD; 5-12yr: 1 TSF BD", forms: ["Syrup"], keywords: ["ambroxol", "ambrox"] },
  { category: "Cough, Cold & Allergy", brand: "Brofex", generic: "Dextromethorphan", dose: "2-6yr: 1 TSF TDS/QDS; 6-12yr: 1.5 TSF TDS/QDS", forms: ["Syrup"], keywords: ["dextromethorphan", "brofex"] },
  { category: "Cough, Cold & Allergy", brand: "Deslor", generic: "Desloratadine", dose: "1/2 TSF/10kg OD", forms: ["Syrup"], keywords: ["desloratadine", "deslor"] },
  { category: "Cough, Cold & Allergy", brand: "Fexo", generic: "Fexofenadine", dose: "6mo-2yr: 1/2 TSF BD or 1 TSF OD; >2yr: 1 TSF BD", forms: ["Syrup"], keywords: ["fexofenadine", "fexo"] },
  { category: "Cough, Cold & Allergy", brand: "Histacin", generic: "Chlorpheniramine", dose: "1-5yr: 0.5 to 1 TSF BD", forms: ["Syrup"], keywords: ["chlorpheniramine", "histacin"] },
  { category: "Cough, Cold & Allergy", brand: "Levostar", generic: "Levosalbutamol", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["levosalbutamol", "levostar"] },
  { category: "Cough, Cold & Allergy", brand: "Mirakof", generic: "Butamirate", dose: "3-6yr: 1 TSF TDS; 6-12yr: 2 TSF TDS", forms: ["Syrup"], keywords: ["butamirate", "mirakof"] },
  { category: "Cough, Cold & Allergy", brand: "Mucolyt", generic: "Bromhexine", dose: "2-5yr: 1/2 TSF TDS; 5-10yr: 1 TSF TDS", forms: ["Syrup"], keywords: ["bromhexine", "mucolyt"] },
  { category: "Cough, Cold & Allergy", brand: "Rupa", generic: "Rupatadine", dose: "1/2 TSF/10kg OD", forms: ["Syrup"], keywords: ["rupatadine", "rupa"] },
  { category: "Cough, Cold & Allergy", brand: "Salbu", generic: "Salbutamol", dose: "1/2 TSF/10kg TDS or QDS", forms: ["Syrup"], keywords: ["salbutamol", "salbu"] },
  { category: "Cough, Cold & Allergy", brand: "Thenglate", generic: "Theophylline", dose: "1 TSF/10kg TDS", forms: ["Syrup"], keywords: ["theophylline", "thenglate"] },
  { category: "Cough, Cold & Allergy", brand: "Tofen", generic: "Ketotifen", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["ketotifen", "tofen"] },

  { category: "Deworming & Antifungals", brand: "Alben", generic: "Albendazole", dose: ">2yr: 2 TSF (Single dose)", forms: ["Syrup"], keywords: ["albendazole", "alben"] },
  { category: "Deworming & Antifungals", brand: "Etrax", generic: "Levamisole", dose: "2/3 TSF/10kg (Single dose)", forms: ["Syrup"], keywords: ["levamisole", "etrax"] },
  { category: "Deworming & Antifungals", brand: "Flugal", generic: "Fluconazole", dose: "1-2 TSF/10kg OD", forms: ["Syrup"], keywords: ["fluconazole", "flugal"] },
  { category: "Deworming & Antifungals", brand: "Melphin", generic: "Pyrantel Pamoate", dose: "1/2 TSF/10kg (Single dose)", forms: ["Syrup"], keywords: ["pyrantel", "melphin"] },
  { category: "Deworming & Antifungals", brand: "Nystat", generic: "Nystatin", dose: "15 drops/10kg QDS", forms: ["Drops"], keywords: ["nystatin", "nystat"] },
  { category: "Deworming & Antifungals", brand: "Solas", generic: "Mebendazole", dose: "1 TSF/10kg BD for 3 days", forms: ["Syrup"], keywords: ["mebendazole", "solas"] },

  { category: "Vitamins, Minerals & Supplements", brand: "Bicozin", generic: "Vit B + Zinc", dose: "1-16yr: 2 TSF OD/BD/TDS", forms: ["Syrup"], keywords: ["vitamin b", "zinc", "bicozin"] },
  { category: "Vitamins, Minerals & Supplements", brand: "Comiron", generic: "Iron Hydroxide", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["iron hydroxide", "comiron"] },
  { category: "Vitamins, Minerals & Supplements", brand: "Ferrolin", generic: "Ferrous Sulphate", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["ferrous sulphate", "ferrolin"] },
  { category: "Vitamins, Minerals & Supplements", brand: "Irofol", generic: "Ferrous Fumarate", dose: "1/2 TSF/10kg BD", forms: ["Syrup"], keywords: ["ferrous fumarate", "irofol"] },
  { category: "Vitamins, Minerals & Supplements", brand: "Pep-20", generic: "Zinc", dose: "1/2 TSF/10kg BD or 1 TSF OD", forms: ["Syrup"], keywords: ["zinc", "pep-20", "pep20"] },
  { category: "Vitamins, Minerals & Supplements", brand: "Pogo", generic: "Multivitamins", dose: "1-4yr: 1 TSF OD; >4yr: 1.5 TSF OD", forms: ["Syrup"], keywords: ["multivitamin", "pogo"] },

  { category: "Neurological & Others", brand: "Barbit Elixir", generic: "Phenobarbitone", dose: "1.5 TSF/10kg BD or 1 TSF TDS", forms: ["Elixir"], keywords: ["phenobarbitone", "barbit"] },
  { category: "Neurological & Others", brand: "Sedil (Tab)", generic: "Diazepam", dose: "2/3 tab/10kg TDS", forms: ["Tablet"], keywords: ["diazepam", "sedil"] },
  { category: "Neurological & Others", brand: "Montair", generic: "Montelukast", dose: "6mo-5yr: 4mg OD; 6-14yr: 5mg OD", forms: ["Tablet", "Sachet"], keywords: ["montelukast", "montair"] },
  { category: "Neurological & Others", brand: "Electro K", generic: "Potassium", dose: "2 TSF/10kg BD", forms: ["Syrup"], keywords: ["potassium", "electro k"] },
  { category: "Neurological & Others", brand: "Lemonika", generic: "Citric acid", dose: "1-5yr: 1 TSF QDS; 6-12yr: 2 TSF QDS", forms: ["Syrup"], keywords: ["citric acid", "lemonika"] },
];

const categories = [
  "All",
  "Antibiotics & Antivirals",
  "Fever, Pain & Inflammation",
  "Gastrointestinal & Digestion",
  "Cough, Cold & Allergy",
  "Deworming & Antifungals",
  "Vitamins, Minerals & Supplements",
  "Neurological & Others",
];

const abbreviations = [
  ["OD", "Once daily"],
  ["BD", "Twice daily"],
  ["TDS", "Three times daily"],
  ["QDS", "Four times daily"],
  ["PR", "Per rectum"],
  ["TSF", "Teaspoonful"],
];

function scoreMatch(med: Med, query: string) {
  if (!query) return 0;
  const q = query.toLowerCase();
  const brand = med.brand.toLowerCase();
  const generic = med.generic.toLowerCase();
  const text = `${med.brand} ${med.generic} ${med.dose} ${med.category} ${med.keywords.join(" ")}`.toLowerCase();

  let score = 0;
  if (brand === q) score += 120;
  if (generic === q) score += 110;
  if (brand.startsWith(q)) score += 80;
  if (generic.startsWith(q)) score += 70;
  if (brand.includes(q)) score += 45;
  if (generic.includes(q)) score += 40;
  if (med.keywords.some((k) => k.toLowerCase().includes(q))) score += 25;
  if (text.includes(q)) score += 10;
  return score;
}

function estimateDose(doseText: string, weight: number) {
  if (!weight || Number.isNaN(weight) || weight <= 0) return null;

  const normalized = doseText
    .replaceAll("1/2", "0.5")
    .replaceAll("2/3", "0.67")
    .replaceAll("3/4", "0.75")
    .replaceAll("1/3", "0.33");

  const tsfMatch = normalized.match(/(\d+(?:\.\d+)?)\s*TSF\/10kg/i);
  if (tsfMatch) {
    const amount = Number(tsfMatch[1]);
    const calc = (amount * weight) / 10;
    return `${Number.isInteger(calc) ? calc : calc.toFixed(2)} TSF approx.`;
  }

  const drop5Match = normalized.match(/(\d+(?:\.\d+)?)\s*drops\/5kg/i);
  if (drop5Match) {
    const amount = Number(drop5Match[1]);
    const calc = (amount * weight) / 5;
    return `${Number.isInteger(calc) ? calc : calc.toFixed(2)} drops approx.`;
  }

  const drop1Match = normalized.match(/(\d+(?:\.\d+)?)\s*drops\/1kg/i);
  if (drop1Match) {
    const amount = Number(drop1Match[1]);
    const calc = amount * weight;
    return `${Number.isInteger(calc) ? calc : calc.toFixed(2)} drops approx.`;
  }

  const tabMatch = normalized.match(/(\d+(?:\.\d+)?)\s*tab\/10kg/i);
  if (tabMatch) {
    const amount = Number(tabMatch[1]);
    const calc = (amount * weight) / 10;
    return `${Number.isInteger(calc) ? calc : calc.toFixed(2)} tab approx.`;
  }

  return "No quick weight estimate available";
}

function MedCard({ med, weight }: { med: Med; weight: number }) {
  const estimate = estimateDose(med.dose, weight);

  return (
    <Card className="rounded-3xl border border-emerald-100 bg-white/95 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
              {med.brand}
            </CardTitle>
            <p className="mt-1 text-sm italic text-slate-600">{med.generic}</p>
          </div>
          <Badge className="rounded-full bg-emerald-600 hover:bg-emerald-600 text-white">
            {med.category.split(" & ")[0]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Common dosage guide
          </p>
          <div className="text-base font-semibold leading-relaxed text-slate-900">
            {med.dose}
          </div>
        </div>

        {weight > 0 && (
          <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4">
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-sky-900">
              <Scale className="h-4 w-4" />
              Quick weight estimate
            </div>
            <p className="text-sm text-slate-800">
              For {weight} kg: <span className="font-semibold">{estimate}</span>
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {med.forms.map((form) => (
            <Badge
              key={form}
              variant="secondary"
              className="rounded-full border border-slate-200 bg-slate-100 text-slate-700"
            >
              {form}
            </Badge>
          ))}
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p className="text-xs leading-relaxed text-amber-900">
              Quick reference only. Always verify age, weight, exact strength,
              formulation, allergy history, renal/hepatic status, and local
              prescribing guidance before final prescription.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PediatricDoseQuickFinder() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [weight, setWeight] = useState("");

  const hasSearch = query.trim().length > 0 || category !== "All";

  const filtered = useMemo(() => {
    if (!hasSearch) return [];

    const q = query.trim().toLowerCase();

    return meds
      .filter((m) => category === "All" || m.category === category)
      .map((m) => ({ ...m, _score: scoreMatch(m, q) }))
      .filter((m) => (q ? m._score > 0 : true))
      .sort((a, b) => b._score - a._score || a.brand.localeCompare(b.brand));
  }, [query, category, hasSearch]);

  const weightNumber = Number(weight);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_35%),linear-gradient(to_bottom,_#f0fdf4,_#f8fafc_38%,_#ffffff_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <Card className="overflow-hidden rounded-[28px] border border-emerald-100 bg-white/90 shadow-sm backdrop-blur">
              <CardContent className="p-5 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                    <Stethoscope className="h-7 w-7" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <Badge className="rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                        Doctor Quick Reference
                      </Badge>
                      <Badge className="rounded-full bg-sky-100 text-sky-800 hover:bg-sky-100">
                        Mobile Ready
                      </Badge>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                      Pediatric Dose Quick Finder
                    </h1>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
                      A clean pediatric medicine search tool for doctors. Search
                      by brand, generic, or filter by category. Results stay hidden
                      until the doctor starts searching.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-[1fr_180px]">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search brand or generic name..."
                      className="h-12 rounded-2xl border-slate-200 bg-white pl-11 text-sm shadow-sm"
                    />
                  </div>

                  <div className="relative">
                    <Scale className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      type="number"
                      inputMode="decimal"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="Weight (kg)"
                      className="h-12 rounded-2xl border-slate-200 bg-white pl-11 text-sm shadow-sm"
                    />
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto pb-1">
                  <div className="flex min-w-max gap-2">
                    {categories.map((c) => (
                      <Button
                        key={c}
                        variant={category === c ? "default" : "outline"}
                        onClick={() => setCategory(c)}
                        className={
                          category === c
                            ? "rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
                            : "rounded-full border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }
                      >
                        {c}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <Card className="rounded-2xl border-emerald-100">
                    <CardContent className="p-4">
                      <p className="text-xs text-slate-500">Database</p>
                      <p className="mt-1 text-2xl font-bold">{meds.length}</p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border-sky-100">
                    <CardContent className="p-4">
                      <p className="text-xs text-slate-500">Categories</p>
                      <p className="mt-1 text-2xl font-bold">{categories.length - 1}</p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border-violet-100">
                    <CardContent className="p-4">
                      <p className="text-xs text-slate-500">Showing</p>
                      <p className="mt-1 text-2xl font-bold">{filtered.length}</p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border-amber-100">
                    <CardContent className="p-4">
                      <p className="text-xs text-slate-500">Theme</p>
                      <p className="mt-1 text-sm font-semibold">Doctor UI</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {!hasSearch ? (
              <Card className="rounded-[28px] border border-dashed border-emerald-200 bg-white/80 shadow-sm">
                <CardContent className="flex flex-col items-center px-6 py-14 text-center sm:px-10">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700">
                    <Pill className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    No medicine shown yet
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                    Start by typing a brand name, generic name, or choose a category.
                    Results will appear only after the doctor begins searching.
                  </p>

                  <div className="mt-6 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left">
                      <p className="text-sm font-semibold text-slate-900">Search</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Brand or generic name
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left">
                      <p className="text-sm font-semibold text-slate-900">Filter</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Clinical category buttons
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left">
                      <p className="text-sm font-semibold text-slate-900">Estimate</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Optional quick weight estimate
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : filtered.length > 0 ? (
              <div className="grid gap-4 sm:gap-5">
                {filtered.map((med) => (
                  <MedCard
                    key={`${med.brand}-${med.generic}`}
                    med={med}
                    weight={weightNumber}
                  />
                ))}
              </div>
            ) : (
              <Card className="rounded-[28px] border border-dashed border-slate-200 bg-white/80 shadow-sm">
                <CardContent className="p-10 text-center">
                  <Pill className="mx-auto mb-3 h-10 w-10 text-slate-300" />
                  <h3 className="text-lg font-semibold text-slate-900">
                    No medicine found
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Try another brand name, generic name, or a broader keyword.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="rounded-[28px] border border-emerald-100 bg-white/90 shadow-sm lg:sticky lg:top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-slate-900">
                  <Info className="h-5 w-5 text-emerald-700" />
                  Quick Guide
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <p className="text-sm leading-relaxed text-emerald-950">
                      Designed for fast doctor-side lookup on both mobile and desktop.
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold text-slate-900">
                    Abbreviations
                  </p>
                  <div className="space-y-2">
                    {abbreviations.map(([short, full]) => (
                      <div
                        key={short}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3"
                      >
                        <Badge
                          variant="secondary"
                          className="rounded-full bg-slate-100 text-slate-800"
                        >
                          {short}
                        </Badge>
                        <span className="text-sm text-slate-600">{full}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="mb-2 text-sm font-semibold text-slate-900">
                    Suggested workflow
                  </p>
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex gap-2">
                      <ChevronRight className="mt-0.5 h-4 w-4 text-emerald-700" />
                      Search by brand or generic name
                    </div>
                    <div className="flex gap-2">
                      <ChevronRight className="mt-0.5 h-4 w-4 text-emerald-700" />
                      Choose a category when needed
                    </div>
                    <div className="flex gap-2">
                      <ChevronRight className="mt-0.5 h-4 w-4 text-emerald-700" />
                      Enter weight for quick estimate
                    </div>
                    <div className="flex gap-2">
                      <ChevronRight className="mt-0.5 h-4 w-4 text-emerald-700" />
                      Confirm exact formulation clinically
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="mb-2 text-sm font-semibold text-slate-900">
                    Safety note
                  </p>
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm leading-relaxed text-rose-900">
                    This interface is a quick lookup tool, not a replacement for
                    formal prescribing references. Concentrations, dosage forms,
                    and local protocols must be verified before prescribing.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          Pediatric Dose Quick Finder • Developed by{" "}
          <a
            href="https://mtahbib.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 transition hover:text-emerald-800 hover:underline"
          >
            Tahbib Manzoor
          </a>
        </footer>
      </div>
    </div>
  );
}