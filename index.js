import React, { useEffect } from "react";
import { motion } from "framer-motion";
// Reemplazo de lucide-react por íconos locales para evitar errores de CDN
// Íconos minimalistas (SVG inline) -> libres de dependencias externas
const makeIcon = (path) => (props) => (
<svg
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="1.8"
strokeLinecap="round"
strokeLinejoin="round"
className={props?.className || "h-5 w-5"}
aria-hidden="true"
>
{path}
</svg>
);


const Candle = makeIcon(
<>
<rect x="9" y="8" width="6" height="12" rx="2"/>
<path d="M12 2c1.5 1.2 2 2.3 2 3.5A2 2 0 1 1 10 5.5C10 4.3 10.5 3.2 12 2z"/>
<path d="M9 12c1.2.8 4.8.8 6 0"/>
</>
);
const Sparkles = makeIcon(
<>
<path d="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5L12 3z"/>
<path d="M19 4l.8 1.8L22 6.5l-2.2.7L19 9l-.8-1.8L16 6.5l2.2-.7L19 4z"/>
<path d="M4 14l.8 1.8L7 16.5l-2.2.7L4 19l-.8-1.8L1 16.5l2.2-.7L4 14z"/>
</>
);
const Leaf = makeIcon(
<>
<path d="M20 4C12 4 4 8 4 16c6 0 10-8 16-12z"/>
<path d="M4 16c0 2.5 2 4 5 4 6 0 9-6 11-10"/>
</>
);
const ShoppingBag = makeIcon(
<>
<path d="M6 8h12l-1 11H7L6 8z"/>
<path d="M9 8V6a3 3 0 0 1 6 0v2"/>
</>
);
const Heart = makeIcon(
<path d="M20.8 7.5a5.5 5.5 0 0 0-9-1.3 5.5 5.5 0 1 0-7.6 7.9L12 22l7.8-7.9a5.5 5.5 0 0 0 1-6.6z"/>
);
const Star = makeIcon(
<path d="M12 2l2.9 6.2L22 9.2l-5 4.7 1.2 6.9L12 17.8 5.8 20.8 7 13.9 2 9.2l7.1-1z"/>
);
const Mail = makeIcon(
<>
<rect x="3" y="5" width="18" height="14" rx="2"/>
<path d="M3 7l9 6 9-6"/>
</>
);
const Phone = makeIcon(
<path d="M6 2h4l1 4-2 1a13 13 0 0 0 6 6l1-2 4 1v4a2 2 0 0 1-2 2 16 16 0 0 1-14-14 2 2 0 0 1 2-2z"/>
);
const MapPin = makeIcon(
<>