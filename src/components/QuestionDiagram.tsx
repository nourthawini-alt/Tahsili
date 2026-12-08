import React from 'react';
import { DiagramSpec } from '../types/quiz';

interface QuestionDiagramProps {
  diagram: DiagramSpec;
}

export const QuestionDiagram: React.FC<QuestionDiagramProps> = ({ diagram }) => {
  const v = diagram.values ?? {};

  const renderSvg = () => {
    switch (diagram.kind) {
      case 'right-triangle':
        return (
          <svg
            viewBox="0 0 320 190"
            className="w-full max-w-[340px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <polygon
              points="70,150 250,150 70,35"
              fill="#eff6ff"
              stroke="#1e3a8a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect x="70" y="132" width="18" height="18" fill="none" stroke="#2563eb" strokeWidth="2" />
            <text x="50" y="96" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">
              {v.a ?? 'a'}
            </text>
            <text x="160" y="172" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">
              {v.b ?? 'b'}
            </text>
            <text x="175" y="84" textAnchor="middle" fill="#2563eb" fontSize="15" fontWeight="700">
              {v.c ?? 'x'}
            </text>
          </svg>
        );

      case 'parallel-lines-angle':
        return (
          <svg
            viewBox="0 0 320 190"
            className="w-full max-w-[340px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="40" y1="60" x2="280" y2="60" stroke="#1e3a8a" strokeWidth="2.5" />
            <line x1="40" y1="130" x2="280" y2="130" stroke="#1e3a8a" strokeWidth="2.5" />
            <polygon points="150,55 162,60 150,65" fill="#1e3a8a" />
            <polygon points="150,125 162,130 150,135" fill="#1e3a8a" />
            <line x1="115" y1="20" x2="205" y2="170" stroke="#2563eb" strokeWidth="2.5" />
            <path d="M 110 60 A 22 22 0 0 0 127 42" fill="none" stroke="#dc2626" strokeWidth="2" />
            <text x="102" y="45" textAnchor="middle" fill="#dc2626" fontSize="13" fontWeight="700">
              {v.angle ?? '115°'}
            </text>
            <path d="M 164 130 A 20 20 0 0 1 175 113" fill="none" stroke="#059669" strokeWidth="2" />
            <text x="198" y="120" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="700">
              {v.target ?? '?'}
            </text>
          </svg>
        );

      case 'circle-inscribed-angle':
        return (
          <svg
            viewBox="0 0 280 200"
            className="w-full max-w-[300px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <circle cx="140" cy="100" r="72" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="2.5" />
            <circle cx="140" cy="100" r="3" fill="#1e3a8a" />
            <polyline
              points="76,133 140,28 204,133"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M 76 133 A 72 72 0 0 0 204 133"
              fill="none"
              stroke="#dc2626"
              strokeWidth="3.5"
            />
            <text x="140" y="64" textAnchor="middle" fill="#2563eb" fontSize="13" fontWeight="700">
              {v.angle ?? '?'}
            </text>
            <text x="140" y="188" textAnchor="middle" fill="#dc2626" fontSize="13" fontWeight="700">
              القوس = {v.arc ?? '100°'}
            </text>
          </svg>
        );

      case 'parabola-vertex':
        return (
          <svg
            viewBox="0 0 300 200"
            className="w-full max-w-[320px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="30" y1="155" x2="270" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="80" y1="20" x2="80" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
            <path
              d="M 105 30 Q 165 180 225 30"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.8"
            />
            <circle cx="165" cy="105" r="4.5" fill="#dc2626" />
            <line x1="165" y1="105" x2="165" y2="155" stroke="#cbd5e1" strokeDasharray="4 3" />
            <line x1="80" y1="105" x2="165" y2="105" stroke="#cbd5e1" strokeDasharray="4 3" />
            <text x="165" y="125" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="700">
              ({v.h ?? 'h'}, {v.k ?? 'k'})
            </text>
          </svg>
        );

      case 'series-resistors':
        return (
          <svg
            viewBox="0 0 340 140"
            className="w-full max-w-[360px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="25" y1="70" x2="80" y2="70" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="80" y="54" width="65" height="32" rx="4" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2.2" />
            <text x="112" y="75" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="700">
              {v.r1 ?? 'R1'}
            </text>
            <line x1="145" y1="70" x2="195" y2="70" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="195" y="54" width="65" height="32" rx="4" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2.2" />
            <text x="227" y="75" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="700">
              {v.r2 ?? 'R2'}
            </text>
            <line x1="260" y1="70" x2="315" y2="70" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="25" cy="70" r="4" fill="#2563eb" />
            <circle cx="315" cy="70" r="4" fill="#2563eb" />
          </svg>
        );

      case 'parallel-resistors':
        return (
          <svg
            viewBox="0 0 340 160"
            className="w-full max-w-[360px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="30" y1="80" x2="85" y2="80" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="85" y1="40" x2="85" y2="120" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="85" y1="40" x2="135" y2="40" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="85" y1="120" x2="135" y2="120" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="135" y="24" width="70" height="32" rx="4" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2.2" />
            <text x="170" y="45" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="700">
              {v.r1 ?? 'R1'}
            </text>
            <rect x="135" y="104" width="70" height="32" rx="4" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2.2" />
            <text x="170" y="125" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="700">
              {v.r2 ?? 'R2'}
            </text>
            <line x1="205" y1="40" x2="255" y2="40" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="205" y1="120" x2="255" y2="120" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="255" y1="40" x2="255" y2="120" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="255" y1="80" x2="310" y2="80" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="85" cy="80" r="4" fill="#2563eb" />
            <circle cx="255" cy="80" r="4" fill="#2563eb" />
          </svg>
        );

      case 'wave-diagram':
        return (
          <svg
            viewBox="0 0 340 160"
            className="w-full max-w-[360px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="25" y1="85" x2="315" y2="85" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
            <path
              d="M 35 85 Q 70 20 105 85 T 175 85 T 245 85 T 315 85"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
            />
            <line x1="70" y1="35" x2="210" y2="35" stroke="#dc2626" strokeWidth="2" />
            <circle cx="70" cy="52" r="3.5" fill="#dc2626" />
            <circle cx="210" cy="52" r="3.5" fill="#dc2626" />
            <text x="140" y="26" textAnchor="middle" fill="#dc2626" fontSize="13" fontWeight="700">
              {v.lambda ?? 'λ'}
            </text>
          </svg>
        );

      case 'inclined-plane':
        return (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[340px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <polygon points="50,150 270,150 270,55" fill="#f1f5f9" stroke="#1e3a8a" strokeWidth="2.5" />
            <g transform="translate(175 88) rotate(-23)">
              <rect x="-20" y="-26" width="40" height="26" rx="3" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
              <text x="0" y="-9" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">
                {v.weight ?? 'mg'}
              </text>
            </g>
            <path d="M 92 150 A 42 42 0 0 0 88 133" fill="none" stroke="#dc2626" strokeWidth="2" />
            <text x="108" y="143" textAnchor="middle" fill="#dc2626" fontSize="13" fontWeight="700">
              {v.angle ?? '30°'}
            </text>
          </svg>
        );

      case 'reaction-energy':
        return (
          <svg
            viewBox="0 0 340 180"
            className="w-full max-w-[360px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="45" y1="20" x2="45" y2="155" stroke="#475569" strokeWidth="2" />
            <line x1="45" y1="155" x2="310" y2="155" stroke="#475569" strokeWidth="2" />
            <path
              d="M 65 80 L 115 80 C 145 80 155 32 180 32 C 205 32 215 125 245 125 L 295 125"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
            />
            <line x1="115" y1="80" x2="235" y2="80" stroke="#94a3b8" strokeDasharray="4 3" />
            <text x="90" y="70" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="700">
              المتفاعلات
            </text>
            <text x="270" y="116" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="700">
              النواتج
            </text>
            <text x="215" y="106" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">
              {v.deltaH ?? 'ΔH < 0'}
            </text>
          </svg>
        );

      case 'bohr-atom':
        return (
          <svg
            viewBox="0 0 260 190"
            className="w-full max-w-[280px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <circle cx="130" cy="95" r="76" fill="none" stroke="#93c5fd" strokeWidth="1.8" strokeDasharray="5 3" />
            <circle cx="130" cy="95" r="52" fill="none" stroke="#60a5fa" strokeWidth="1.8" />
            <circle cx="130" cy="95" r="28" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <circle cx="130" cy="95" r="15" fill="#1e3a8a" />
            <text x="130" y="100" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
              {v.symbol ?? 'Na'}
            </text>
            <circle cx="130" cy="19" r="4.5" fill="#dc2626" />
            <circle cx="130" cy="43" r="4" fill="#2563eb" />
            <circle cx="182" cy="95" r="4" fill="#2563eb" />
            <circle cx="78" cy="95" r="4" fill="#2563eb" />
            <circle cx="130" cy="147" r="4" fill="#2563eb" />
            <text x="130" y="184" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">
              المستويات: {v.shells ?? '2, 8, 1'}
            </text>
          </svg>
        );

      case 'galvanic-cell':
        return (
          <svg
            viewBox="0 0 340 180"
            className="w-full max-w-[360px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <rect x="45" y="70" width="90" height="85" rx="6" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2" />
            <rect x="205" y="70" width="90" height="85" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <rect x="70" y="50" width="16" height="80" rx="2" fill="#64748b" />
            <rect x="254" y="50" width="16" height="80" rx="2" fill="#d97706" />
            <path d="M 110 85 L 110 42 L 230 42 L 230 85" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
            <polyline points="78,50 78,22 262,22 262,50" fill="none" stroke="#1e293b" strokeWidth="2" />
            <circle cx="170" cy="22" r="11" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
            <text x="170" y="26" textAnchor="middle" fill="#2563eb" fontSize="11" fontWeight="700">
              V
            </text>
            <text x="90" y="172" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">
              {v.anode ?? 'أنود'}
            </text>
            <text x="250" y="172" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">
              {v.cathode ?? 'كاثود'}
            </text>
          </svg>
        );

      case 'plant-cell':
        return (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[340px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <rect x="40" y="20" width="240" height="140" rx="18" fill="#dcfce7" stroke="#15803d" strokeWidth="4" />
            <rect x="52" y="32" width="216" height="116" rx="12" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1.8" />
            <ellipse cx="145" cy="90" rx="60" ry="38" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <text x="145" y="94" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">
              الفجوة العصارية
            </text>
            <circle cx="228" cy="66" r="20" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2" />
            <text x="228" y="70" textAnchor="middle" fill="#4c1d95" fontSize="11" fontWeight="700">
              النواة
            </text>
            <ellipse cx="225" cy="118" rx="18" ry="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="225" y="122" textAnchor="middle" fill="#92400e" fontSize="9" fontWeight="700">
              ميتوكندريا
            </text>
          </svg>
        );

      case 'dna-pairing':
        return (
          <svg
            viewBox="0 0 320 160"
            className="w-full max-w-[340px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <line x1="65" y1="25" x2="65" y2="135" stroke="#1e3a8a" strokeWidth="4" />
            <line x1="255" y1="25" x2="255" y2="135" stroke="#1e3a8a" strokeWidth="4" />
            <line x1="65" y1="45" x2="255" y2="45" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="6 4" />
            <line x1="65" y1="80" x2="255" y2="80" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4" />
            <line x1="65" y1="115" x2="255" y2="115" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="6 4" />
            <rect x="115" y="34" width="90" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" />
            <text x="160" y="49" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">
              {v.pair1 ?? 'A = T'}
            </text>
            <rect x="115" y="69" width="90" height="22" rx="4" fill="#ecfdf5" stroke="#059669" />
            <text x="160" y="84" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="700">
              {v.pair2 ?? 'G ≡ C'}
            </text>
            <rect x="115" y="104" width="90" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" />
            <text x="160" y="119" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">
              {v.pair1 ?? 'T = A'}
            </text>
          </svg>
        );

      case 'energy-pyramid':
        return (
          <svg
            viewBox="0 0 320 180"
            className="w-full max-w-[340px] h-auto mx-auto"
            role="img"
            aria-label={diagram.caption}
          >
            <polygon points="160,20 120,60 200,60" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
            <text x="160" y="50" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="700">
              مفترسات عليا
            </text>
            <polygon points="120,60 95,95 225,95 200,60" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="160" y="82" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">
              مستهلكات ثانوية
            </text>
            <polygon points="95,95 70,130 250,130 225,95" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="160" y="117" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">
              مستهلكات أولية
            </text>
            <polygon points="70,130 45,165 275,165 250,130" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="160" y="152" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="700">
              المنتجات ({v.base ?? '100%'})
            </text>
          </svg>
        );
    }
  };

  return (
    <figure className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
      <div dir="ltr">{renderSvg()}</div>
      <figcaption className="mt-2.5 text-xs font-medium text-slate-600">
        {diagram.caption}
      </figcaption>
    </figure>
  );
};
