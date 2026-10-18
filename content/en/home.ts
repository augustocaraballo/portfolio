import type { Home } from "../home";
import { pending } from "../pending";

export const home: Home = {
  eyebrow: pending("rótulo de la bienvenida, encima del título"),
  title: {
    name: pending("nombre en el título de la bienvenida (el h1 del inicio)"),
    role: pending("rol en el título de la bienvenida, en su propia línea"),
  },
  summary: pending("resumen de la bienvenida, un párrafo"),
};
