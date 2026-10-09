import type { Home } from "../home";
import { pending } from "../pending";

export const home: Home = {
  summary: [
    pending("primera frase del resumen de la bienvenida"),
    pending("segunda frase del resumen de la bienvenida"),
  ],
};
