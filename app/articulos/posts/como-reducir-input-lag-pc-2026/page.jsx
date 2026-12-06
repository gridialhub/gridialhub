import Link from "next/link";
import { posts } from "../../posts";
import styles from "../stuttering-buenos-fps-pc/page.module.css";

const siteUrl = "https://gridialhub.com";
const post = posts.find(({ slug }) => slug === "posts/como-reducir-input-lag-pc-2026");
const { title, excerpt: description, date, readingTime } = post;
const articleUrl = new URL(post.href, siteUrl).href;
const imageUrl = new URL(post.image, siteUrl).href;
const socialImage = new URL("/articulos/input-lag-pc-2026-og.webp", siteUrl).href;
const imageAlt = "Una mano sobre un ratón frente a un monitor con una diana de entrenamiento";
const shortTitle = "Cómo reducir el input lag en PC en 2026";

const sections = [
  ["diagnostico", "Identifica qué se está retrasando"],
  ["nvidia-reflex", "NVIDIA Reflex y el modo de baja latencia"],
  ["amd-anti-lag", "AMD Anti-Lag y Anti-Lag 2"],
  ["intel-xell", "Intel Xe Low Latency"],
  ["vrr", "G-SYNC, FreeSync y V-Sync"],
  ["windows", "Monitor, ratón y Windows 11"],
  ["medicion", "Cómo comprobar si bajó la latencia"],
  ["fuentes", "Fuentes técnicas"],
];

const sources = [
  ["Guía de latencia de NVIDIA", "https://www.nvidia.com/en-us/geforce/guides/system-latency-optimization-guide/"],
  ["AMD Radeon Anti-Lag y Anti-Lag 2", "https://www.amd.com/en/products/software/adrenalin/radeon-software-anti-lag.html"],
  ["Guía técnica de Intel XeLL", "https://www.intel.com/content/www/us/en/developer/articles/technical/xell-developer-guide.html"],
  ["Activar FreeSync en AMD Software", "https://www.amd.com/en/resources/support-articles/faqs/DH3-013.html"],
  ["Pruebas y ajustes de G-SYNC de Blur Busters", "https://blurbusters.com/gsync/gsync101-input-lag-tests-and-settings//"],
  ["Optimizaciones de Windows 11 para juegos en ventana", "https://support.microsoft.com/en-us/windows/hardware/display-graphics/optimizations-for-windowed-games-in-windows-11"],
  ["Documentación de métricas de PresentMon", "https://github.com/GameTechDev/PresentMon/blob/main/README-CaptureApplication.md"],
  ["Medición con NVIDIA Reflex Analyzer", "https://www.nvidia.com/en-us/geforce/news/reflex-latency-analyzer-360hz-g-sync-monitors/"],
];

export const metadata = {
  title: "Cómo reducir el input lag en PC en 2026 | Reflex y Anti-Lag",
  description,
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    type: "article",
    siteName: "GridialHub",
    publishedTime: date,
    images: [{ url: socialImage, width: 1200, height: 630, alt: imageAlt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      headline: title,
      description,
      image: [imageUrl],
      datePublished: date,
      inLanguage: "es",
      articleSection: post.category,
      mainEntityOfPage: articleUrl,
      author: { "@type": "Person", name: "Gridial", url: `${siteUrl}/sobre-gridial` },
      publisher: { "@type": "Organization", name: "GridialHub", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Artículos", item: `${siteUrl}/articulos` },
        { "@type": "ListItem", position: 3, name: shortTitle, item: articleUrl },
      ],
    },
  ],
};

export default function InputLagArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className={`card article-page ${styles.article}`}>
        <nav className={styles.breadcrumbs} aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
          <Link href="/articulos">Artículos</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Input lag en PC</span>
        </nav>
        <header className={styles.header}>
          <h1>{title}</h1>
          <p className={styles.meta}>Por <Link href="/sobre-gridial">Gridial</Link> · <time dateTime={date}>6 de diciembre de 2026</time> · {readingTime}</p>
          <p className={styles.lead}>
            Si el apuntado se siente pesado aunque la imagen se vea fluida, empieza por comprobar qué ocurre entre mover el ratón y ver la respuesta. El juego, la cola de renderizado y el monitor pueden añadir demora en puntos distintos.
          </p>
        </header>
        <figure className={styles.hero}>
          <img src={post.image} width="1600" height="900" fetchPriority="high" alt={imageAlt} />
          <figcaption>Ilustración generada con IA para GridialHub.</figcaption>
        </figure>
        <div className={styles.content}>
          <p className={styles.summary}>
            Para empezar, comprueba los Hz de tu monitor y prueba el modo de baja latencia dentro del juego. Haz la primera comparación con la generación de fotogramas apagada. Si la GPU apenas tiene margen, baja un ajuste gráfico exigente y repite la misma escena.
          </p>
          <nav className={styles.contents} aria-label="Contenido del artículo">
            <p className={styles.boxTitle}>En esta guía</p>
            <ol>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
          </nav>

          <section aria-labelledby="diagnostico">
            <h2 id="diagnostico">Identifica qué se está retrasando</h2>
            <p>El input lag local es el tiempo desde una acción física hasta su primera respuesta visible. Incluye el periférico, el momento en que el juego lee la entrada, el trabajo de CPU y GPU, y la presentación en pantalla. Con una cadencia estable, 60 FPS equivalen a un fotograma cada 16,67 ms y 240 FPS a uno cada 4,17 ms. Esos intervalos describen la cadencia de la imagen. La respuesta completa puede abarcar varias etapas y más de un intervalo.</p>
            <ul>
              <li><strong>El apuntado responde tarde también sin conexión.</strong> Prueba la latencia local en un campo de entrenamiento o un modo offline.</li>
              <li><strong>El movimiento se congela o avanza a saltos.</strong> Revisa el tiempo por fotograma con la <Link href="/articulos/posts/stuttering-buenos-fps-pc">guía de tirones en PC</Link>.</li>
              <li><strong>La cámara responde bien, pero los impactos tardan en registrarse.</strong> Revisa el ping, su variación y la pérdida de paquetes antes de cambiar ajustes gráficos.</li>
            </ul>
            <p>Si la GPU se mantiene cerca de su capacidad durante la prueba, baja la resolución interna, el trazado de rayos o un ajuste costoso y vuelve a medir. La saturación puede favorecer que se acumule trabajo pendiente. Si reducir la carga gráfica apenas cambia los FPS, comprueba si hay un límite activo o si el juego depende más de la CPU en esa escena.</p>
          </section>

          <section aria-labelledby="nvidia-reflex">
            <h2 id="nvidia-reflex">NVIDIA Reflex y el modo de baja latencia</h2>
            <p>Si el juego ofrece <strong>NVIDIA Reflex Low Latency</strong>, actívalo desde su menú. Reflex coordina la entrega de trabajo de la CPU a la GPU para reducir la cola de renderizado. Compara primero <strong>Desactivado</strong> y <strong>Activado</strong> en la misma escena, con el mismo límite de FPS.</p>
            <p>Prueba <strong>Activado + Boost</strong> si las frecuencias de la GPU bajan durante el juego y ves margen para mejorar la respuesta. Boost mantiene frecuencias más elevadas y puede aumentar el consumo. Decide con una comparación repetida en tu equipo.</p>
            <p>Si el juego carece de Reflex, prueba <strong>Modo de baja latencia</strong> en el perfil del título en el Panel de control de NVIDIA. Su efecto depende del juego y de la API gráfica. Si Reflex está activo, este tiene prioridad sobre el modo del controlador.</p>
          </section>

          <section aria-labelledby="amd-anti-lag">
            <h2 id="amd-anti-lag">AMD Anti-Lag y Anti-Lag 2</h2>
            <p><strong>Anti-Lag 2</strong> requiere integración por parte del desarrollador y hardware compatible. Si aparece en el menú del juego, úsalo para la prueba comparativa. La disponibilidad depende del título y de la GPU.</p>
            <p>Si el título carece de Anti-Lag 2, abre <strong>AMD Software: Adrenalin Edition</strong>, selecciona el perfil del juego y prueba <strong>Radeon Anti-Lag</strong> si figura como compatible. Cambia una sola opción de latencia por prueba y conserva el mismo ajuste de FreeSync, sincronización y límite de FPS.</p>
          </section>

          <section aria-labelledby="intel-xell">
            <h2 id="intel-xell">Intel Xe Low Latency</h2>
            <p><strong>XeLL</strong> es la tecnología de Intel que ajusta cuándo se inicia el trabajo de cada fotograma. La guía técnica de Intel documenta la reducción de latencia en GPU Intel Arc y explica cómo se coordina con la generación de fotogramas XeSS. Busca la opción que exponga el juego y comprueba la compatibilidad de la versión que tienes instalada.</p>
            <p>Evalúa la generación de fotogramas después de establecer una referencia con ella apagada. Los cuadros interpolados pueden mejorar la fluidez visual, mientras que la frecuencia con la que el juego simula el mundo y procesa tus entradas depende de su cadencia base. Compara la respuesta y los FPS por separado.</p>
          </section>

          <section aria-labelledby="vrr">
            <h2 id="vrr">G-SYNC, FreeSync y V-Sync</h2>
            <p><strong>G-SYNC y FreeSync</strong> usan frecuencia de refresco variable (VRR). Dentro del rango compatible, el monitor adapta su refresco a la llegada de los fotogramas. Activa Adaptive-Sync en el menú del monitor si tu modelo lo requiere, habilita G-SYNC o FreeSync en el controlador y comprueba que el modo esté funcionando durante el juego.</p>
            <p><strong>Si quieres evitar el tearing</strong>, prueba VRR con V-Sync como respaldo al alcanzar el techo de refresco y mantén los FPS por debajo de ese techo. En G-SYNC con Reflex, NVIDIA documenta que la combinación con V-Sync puede aplicar un límite automático inferior a los Hz del monitor. Comprueba primero si ya está actuando. Si necesitas un límite manual, prueba unos FPS por debajo del techo, por ejemplo 141 en un monitor de 144 Hz, y ajusta si sigue alcanzándolo. Usa un solo limitador manual para poder reproducir la prueba.</p>
            <p><strong>Si priorizas la respuesta y toleras el tearing</strong>, prueba con V-Sync apagado y mide. Si al liberar los FPS la GPU queda saturada, ensaya un límite sostenible o reduce la carga gráfica. En FreeSync, comprueba en Adrenalin el rango del monitor, cuando esté disponible. Por debajo de ese rango, los modelos con compensación de baja frecuencia pueden repetir refrescos para mantener VRR. Las repeticiones no añaden actualizaciones del juego.</p>
          </section>

          <section aria-labelledby="windows">
            <h2 id="windows">Monitor, ratón y Windows 11</h2>
            <ol>
              <li><strong>Confirma los Hz en uso.</strong> Ve a <strong>Configuración → Sistema → Pantalla → Pantalla avanzada</strong>, elige el monitor correcto y verifica la frecuencia seleccionada. Si juegas en un televisor, prueba su modo Juego para reducir el procesamiento de imagen.</li>
              <li><strong>Prueba el modo de pantalla.</strong> Para juegos compatibles con DirectX 10 u 11 en ventana o sin bordes, Microsoft documenta la opción <strong>Optimizaciones para juegos en ventana</strong> en <strong>Pantalla → Gráficos</strong>. Reinicia el juego después del cambio y compáralo con pantalla completa si ofrece ambos modos.</li>
              <li><strong>Aísla el periférico.</strong> Si la respuesta se siente irregular, compara el ratón con su receptor directo o por cable si admite ambos. Mantén la sensibilidad y la tasa de sondeo iguales. Si los tirones aparecen al moverlo a una tasa de sondeo alta, repite con una inferior.</li>
            </ol>
          </section>

          <section aria-labelledby="medicion">
            <h2 id="medicion">Cómo comprobar si bajó la latencia</h2>
            <ol>
              <li><strong>Fija una referencia.</strong> Elige una escena accesible sin conexión. Mantén iguales la resolución, los Hz, el límite de FPS y la posición de la cámara. Deja que el juego termine de cargar antes de comparar.</li>
              <li><strong>Cambia una sola variable.</strong> Alterna entre la configuración original y la nueva. PresentMon puede registrar tiempos por fotograma y métricas de distintas etapas, según la captura. Si usas <em>PC Latency</em>, la métrica documentada cubre desde que el PC recibe la entrada hasta el envío del fotograma a la pantalla. Los tiempos por fotograma responden a una pregunta distinta y sirven para encontrar picos o irregularidades en la entrega.</li>
              <li><strong>Mide clic a pantalla si necesitas la cadena completa.</strong> Usa un Reflex Analyzer con un monitor y un ratón compatibles, o una cámara rápida que capte en el mismo plano una referencia visible del clic y la respuesta en pantalla. Graba siempre la misma zona. A 240 fotogramas por segundo, cada cuadro de vídeo representa unos 4,17 ms, así que una diferencia de 1 ms queda por debajo de la resolución de esa comparación casera.</li>
              <li><strong>Repite y conserva la mediana.</strong> Una decena de clics por ajuste sirve como primera comparación. Registra también cuánta dispersión hay entre intentos. Si la diferencia es similar a la variación de la prueba o a su resolución, considera el resultado inconcluso.</li>
            </ol>
            <p>Una buena configuración te da una respuesta consistente en las escenas donde juegas. Para probar la tuya, empieza por el modo de baja latencia del juego, ajusta VRR y V-Sync según tu tolerancia al tearing y guarda la combinación que puedas reproducir.</p>
          </section>

          <section className={styles.sources} aria-labelledby="fuentes">
            <h2 id="fuentes">Fuentes técnicas</h2>
            <p>Los valores de cadencia son conversiones matemáticas. Las configuraciones de la guía son puntos de partida para pruebas en tu PC.</p>
            <ul>{sources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </section>
        </div>
      </article>
    </>
  );
}
