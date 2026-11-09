# Traducción al inglés de los diagramas del portafolio, en Figma

Instrucciones para el agente de Figma. Son 11 piezas del portafolio de Augusto que tienen
texto en español dibujado en Figma. Hay que crear su versión en inglés.

## Reglas generales

1. **No toques las versiones en español.** Duplica cada frame al lado del original y
   trabaja sobre la copia. Nombre de la copia: el id de la pieza + ` / en` (por ejemplo,
   `c1-plug-and-play / en`).
2. **Solo cambia el texto.** Mismo tamaño de frame, misma posición, misma fuente, mismo
   peso, mismo tamaño de letra, mismos colores, mismo auto layout y mismos espaciados.
3. **Si el inglés es más largo**, deja que el texto pase a otra línea dentro del ancho
   que ya tiene. No achiques la letra ni muevas cajas. Si algo se desborda o choca,
   no lo arregles: anótalo en la lista final.
4. **Usa exactamente las traducciones de las tablas.** Coinciden con los textos
   alternativos del sitio en inglés. No las mejores ni las acortes. Si una traducción
   no cabe o te parece mal, anótala en la lista final y deja la de la tabla.
5. **Lo que no se traduce**:
   - Los bancos ficticios: Banco Norte, Banco Cardinal.
   - Nombres propios y de producto: Figma, MUI, OTP, Smart POS, UF, RUT.
   - El código, las claves y los valores hexadecimales: `applicantName`,
     `primary/main`, `#008668`, etc.
   - Los nombres de capas que ya están en inglés (Card, Body, Content, Button).
   - El nombre de negocio ficticio "Panadería Los Almendros".
   - Excepciones marcadas en las tablas (algunos valores de código sí se traducen).
6. **Números en inglés**: punto decimal en vez de coma (`0,25` → `0.25`) y el
   porcentaje pegado al número (`0,8 %` → `0.8%`).
7. **Comillas**: si el texto en español lleva comillas tipográficas, el inglés también.
8. **Exportación**: igual que la versión en español de cada pieza (mismo formato, mismo
   tamaño y, si el español tiene el texto convertido en contornos, el inglés también).
9. **Al terminar**, entrega una lista corta con:
   - las piezas hechas;
   - cualquier texto que se desbordó o que no encontraste;
   - cualquier texto en español que quedó y no está en estas tablas.

---

## Caso 1

### c1-componentes-de-figma — tres tarjetas de Figma

| Español | Inglés |
| --- | --- |
| Abre tu cuenta corriente | Open your checking account |
| Solo necesitas tu RUT y tu correo electrónico. | All you need is your RUT and your email. |
| Continuar | Continue |
| Siguiente | Next |
| Seguir | Proceed |

Las capas (Card, Body, Content, Button) no cambian.

### c1-variables-de-javascript — el bloque de código

Aquí el código sí se traduce, porque es un ejemplo para leer.

| Español | Inglés |
| --- | --- |
| `textoBoton` | `buttonText` |
| `colorMarca` | `brandColor` |
| `"Siguiente"` | `"Next"` |
| `"Seguir"` | `"Proceed"` |
| `// Otro banco, mismo botón` | `// Another bank, same button` |

`variables.js`, `let`, los hexadecimales y `// Banco Norte`, `// Banco Cardinal` no cambian.
Las palabras `"Next"` y `"Proceed"` tienen que coincidir con los botones de
c1-componentes-de-figma.

### c1-estilos-vs-logica — el iceberg

| Español | Inglés |
| --- | --- |
| Estilos | Styles |
| Lógica | Logic |

El código bajo el agua ya está en inglés.

### c1-diagrama-de-la-reunion — tablas relacionadas

| Español | Inglés |
| --- | --- |
| Flujo | Flow |
| id | id |
| espacio | space |
| Screen | Screen |
| flujo | flow |
| Componente | Component |
| screen | screen |
| tipo | type |
| Variable | Variable |
| nombre | name |
| valor | value |
| plantilla (título de la caja del centro) | Template |
| procedencia | origin |
| se marca como | is marked as |
| se instancia | is instantiated |
| Instancia | Instance |
| plantilla (campo de Instancia) | template |
| Guarda | Stores |
| Valor | Value |
| variable | variable |
| instancia | instance |
| lo único que cambia la instancia | the only thing the instance changes |
| Espacio del equipo A | Team A's space |
| Espacio del equipo B | Team B's space |

Las cardinalidades (1, N) no cambian.

### c1-plug-and-play — diagrama de arriba abajo

| Español | Inglés |
| --- | --- |
| Lo que nació de la arquitectura de plantillas | What grew out of the template architecture |
| Dos aplicaciones casi iguales | Two nearly identical apps |
| Arquitectura de plantillas | Template architecture |
| Variables de Figma | Figma variables |
| Sistema de diseño multimarca | Multi-brand design system |
| Aplicaciones plug and play | Plug-and-play apps |

Si la pieza tiene versión de celular, tradúcela igual.

### c1-dos-versiones-plantilla — dos pantallas lado a lado

Tiene que quedar en 768 × 463, como el SVG en español.

**Columna izquierda**

| Español | Inglés |
| --- | --- |
| Terminales para comercios | Card terminals for merchants |
| Elija sus terminales | Choose your terminals |
| Su empresa fue aprobada. Elija cuántos terminales necesita; el arriendo se cobra cada mes. | Your business was approved. Choose how many terminals you need. Rent is charged monthly. |
| Terminal móvil | Mobile terminal |
| Se conecta a su celular por Bluetooth. | Connects to your phone via Bluetooth. |
| Terminal inalámbrico | Wireless terminal |
| Con chip propio e impresora de comprobantes. | Built-in SIM and receipt printer. |
| Pantalla táctil; también emite boletas. | Touchscreen. Also prints receipts. |
| UF 0,25 / mes | UF 0.25 / mo |
| UF 0,45 / mes | UF 0.45 / mo |
| UF 0,60 / mes | UF 0.60 / mo |
| Total mensual | Monthly total |
| UF 1,50 | UF 1.50 |
| Comisión desde 0,8 % por venta. | Fee from 0.8% per sale. |
| Continuar | Continue |

**Columna derecha**

| Español | Inglés |
| --- | --- |
| Cuenta corriente para empresas | Business checking account |
| ¡Felicitaciones, tu empresa fue aprobada! | Congratulations, your business was approved! |
| Tu cuenta está a un paso. Revisa la oferta y continúa para firmar. | Your account is one step away. Review the offer and continue to sign. |
| Cuenta Corriente Pyme | Business Checking Account |
| Incluye tarjeta de débito, chequera digital y transferencias sin costo. | Includes a debit card, a digital checkbook and free transfers. |
| Continuar | Continue |

---

## Caso 2

### c2-contexto-de-la-skill — lo que le di y lo que devuelve

| Español | Inglés |
| --- | --- |
| Lo que le di | What I gave it |
| Documentación de MUI | MUI documentation |
| de donde sale la estructura | where the structure comes from |
| El modo default de Figma | The Figma default mode |
| esa estructura, sin marca | that structure, unbranded |
| Modos de bancos ya hechos | Existing bank modes |
| con mi criterio explicado | with my reasoning explained |
| Los sitios de varios bancos | Several banks' sites |
| para medir qué sacaba de cada uno | to measure what it pulled from each |
| La skill | The skill |
| Lo que devuelve | What it returns |
| La estructura del modo default, con los valores del banco nuevo. | The default mode's structure, with the new bank's values. |

El JSON no cambia.

### c2-restricciones — las reglas

| Español | Inglés |
| --- | --- |
| Las reglas que le puse a la skill | The rules I gave the skill |
| No alterar la estructura, solo los valores | Don't change the structure, only the values |
| Ante la duda, preguntarme | When in doubt, ask me |
| Si la duda sigue, dejar el valor del modo default | If the doubt remains, keep the default mode's value |
| Y nunca inventar. | And never make anything up. |

Los números 01, 02, 03 no cambian. El subrayado de la última frase se mantiene.

### c2-cadena-de-publicacion — la cascada de archivos

| Español | Inglés |
| --- | --- |
| Archivos de Figma | Figma files |
| Archivo central | Central file |
| Cuenta corriente | Business checking account |
| Registro | Sign-up |
| OTP | OTP |
| publicar / actualizar | publish / update |
| Y recién aquí veías si el color quedó bien | Only now could you see if the color was right |

Si la pieza tiene versión de celular, tradúcela igual.

---

## Caso 3

### c3-etapas-y-estados — el recorrido de etapas

| Español | Inglés |
| --- | --- |
| Etapas | Stages |
| retorno | loop back |
| Registro | Sign-up |
| OTP | Verification |
| Evaluación | Underwriting |
| Oferta | Offer |
| Firma | Signing |
| Las etapas son un recorrido que puede volver atrás. Cualquier etapa puede ir a cualquiera. | Stages are a path that can go back. Any stage can lead to any other. |

### c3-origen-de-los-datos — dos bloques de datos

| Español | Inglés |
| --- | --- |
| Datos que vienen con la solicitud | Data that comes with the application |
| En cualquier solicitud existen | Present in every application |
| Datos de fuentes externas | Data from external sources |
| Cambian según el producto | Changes by product |

Valores de ejemplo: las claves (`applicantName`, `requestId`…) no cambian. Estos valores
sí se traducen, para que el lector entienda el ejemplo:

| Español | Inglés |
| --- | --- |
| `"capital_trabajo"` | `"working_capital"` |
| `"evaluacion"` | `"underwriting"` |
| `"activa"` | `"active"` |

`"Panadería Los Almendros"`, `"76.482.193-9"`, `"a41f-90c2"`, las fechas y `null` no cambian.
