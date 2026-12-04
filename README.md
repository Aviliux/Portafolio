[README.md](https://github.com/user-attachments/files/35894726/README.md)
# Del campo a los datos · Portafolio de Gestión y Visualización de Datos

Portafolio digital de **Daniela Ávila Brenes** (C10780), desarrollado para el curso **AE-0163 Gestión y Visualización de Datos**
de la Escuela de Economía Agrícola y Agronegocios, Universidad de Costa Rica, Sede Rodrigo Facio · II Ciclo 2026.
Docente: Melissa Gamboa Naranjo.

🌐 **Ver el portafolio:** https://TU-USUARIO.github.io/TU-REPOSITORIO/
<!-- TODO: reemplazar por el enlace de GitHub Pages -->

---

## ¿Qué reúne este portafolio?

Tres casos de análisis documentados de la pregunta a la recomendación. Cada uno sigue el mismo flujo:
**pregunta → obtención de datos → limpieza y ETL → modelado → visualización → recomendaciones**.

| Caso | Pregunta de análisis | Hallazgo principal | Herramientas |
|:---:|---|---|---|
| **1** · [Ver caso](caso1.html) | ¿Qué segmento de cliente es más rentable y cómo varía por región y año? | Consumer genera el 50,6 % de las ventas, pero tiene el menor margen (11,7 %). Tables pierde dinero en los tres segmentos. | Power BI, Power Query |
| **2** · [Ver caso](caso2.html) | ¿Cómo evolucionan las ventas, qué peso tiene el canal en línea y qué productos acumulan inventario? | Las ventas caen cerca de un 18 % entre 2007 y 2009, sobre todo en tiendas físicas. El canal en línea se mantiene cerca del 22 %. | SQL Server, Power Query, Power BI |
| **3** · [Ver caso](caso3.html) | ¿Qué explica el beneficio, dónde hay más devoluciones y qué ventas se esperan? | La subcategoría es lo que más explica el beneficio. West devuelve el 12,7 % de sus pedidos frente a un 2,8–3,1 % en las demás regiones. | Power BI, DAX, Python |

## Datos utilizados

| Caso | Fuente | Descripción |
|:---:|---|---|
| 1 | `Dataset1.xlsx` + `Dataset2.xlsx` | Dos bases de ventas minoristas tipo Superstore (10.084 filas), unidas y depuradas en Power Query. |
| 2 | ContosoRetailDW | Almacén de datos de demostración de Microsoft. Se usaron FactSales, FactOnlineSales y FactInventory. |
| 3 | `Superstore_Dataset.xlsx` | Hojas Orders (5.899 líneas, 2019–2020) y Returns. |

## Estructura del repositorio

```
├── index.html            Página principal del portafolio
├── caso1.html            Caso 1 · Rentabilidad por segmento
├── caso2.html            Caso 2 · Constelación de hechos en ContosoRetailDW
├── caso3.html            Caso 3 · SuperStore con Python
├── assets/
│   ├── css/estilo.css    Estilos propios (paleta verde oliva)
│   └── js/portafolio.js  Interacciones: filtros, pestañas, visor de imágenes
├── images/               Capturas de dashboards, modelos y gráficos
└── archivos/             Dashboards de Power BI (.pbix) para descargar
```

## Cómo usar los archivos

**Ver el sitio en tu computadora:** descargá el repositorio y abrí `index.html` en el navegador, o usá la extensión
*Live Server* de Visual Studio Code.

**Abrir los dashboards:** los archivos `.pbix` de la carpeta `archivos/` se abren con
[Power BI Desktop](https://powerbi.microsoft.com/desktop/), disponible para Windows.

**Caso 3:** los visuales avanzados son scripts de Python ejecutados dentro de Power BI. Para verlos hace falta
tener Python instalado con `pandas`, `numpy`, `matplotlib`, `seaborn`, `scipy`, `scikit-learn` y `statsmodels`,
e indicar su ruta en *Archivo → Opciones y configuración → Opciones → Scripts de Python*.

## Créditos

- Diseño propio construido a partir de la plantilla [Massively](https://html5up.net/massively) de HTML5 UP (licencia CCA 3.0).
- Tipografías IBM Plex Sans e IBM Plex Mono (Google Fonts) e íconos de Font Awesome.
- Paleta de colores "April": `#CACDA5` `#99A285` `#4E4F3D` `#636851` `#A3A277` `#A0B179`.

---

📬 **Contacto:** daniela.avilabrenes@ucr.ac.cr
