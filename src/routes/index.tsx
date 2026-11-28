import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  CircleCheck,
  Clock3,
  Gift,
  Monitor,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Utensils,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/safe-image";
import { GENERAL_CTA_TARGET, PRICE_SECTION_ID, PURCHASE_OPTIONS } from "@/lib/air-fryer-offers";
import heroImage from "@/assets/hero-airfryer.webp.asset.json";
import recipe01 from "@/assets/receta-01.webp.asset.json";
import recipe02 from "@/assets/receta-02.webp.asset.json";
import recipe03 from "@/assets/receta-03.webp.asset.json";
import recipe04 from "@/assets/receta-04.webp.asset.json";
import recipe05 from "@/assets/receta-05.webp.asset.json";
import recipe06 from "@/assets/receta-06.webp.asset.json";
import recipe07 from "@/assets/receta-07.webp.asset.json";
import recipe08 from "@/assets/receta-08.webp.asset.json";
import recipe09 from "@/assets/receta-09.webp.asset.json";
import recipe10 from "@/assets/receta-10.webp.asset.json";
import recipe11 from "@/assets/receta-11.webp.asset.json";
import recipe12 from "@/assets/receta-12.webp.asset.json";
import recipeShowcase from "@/assets/mosaico-recetas.webp.asset.json";
import bonusShopping from "@/assets/bono-lista-compras.webp.asset.json";
import bonusMenu from "@/assets/bono-menu-30-dias.webp.asset.json";
import bonusFreezing from "@/assets/bono-congelacion.webp.asset.json";
import bonusSeasonings from "@/assets/bono-condimentos.webp.asset.json";
import bonusQuickMeals from "@/assets/bono-15-minutos.webp.asset.json";
import bonusRomantic from "@/assets/bono-cenas-romanticas.webp.asset.json";
import reviewLasagna from "@/assets/opinion-lasanha.png.asset.json";
import reviewChicken from "@/assets/opinion-frango.webp.asset.json";
import reviewSandwich from "@/assets/opinion-sanduiche.png.asset.json";
import reviewMuffin from "@/assets/opinion-muffin.png.asset.json";
import reviewCoxinha from "@/assets/opinion-coxinha.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "200+ Recetas para Freidora de Aire | Chef Luana" },
      {
        name: "description",
        content:
          "Recetas dulces y saladas, fáciles de preparar, para disfrutar tu freidora de aire todos los días.",
      },
      { property: "og:title", content: "200+ Recetas para Freidora de Aire | Chef Luana" },
      {
        property: "og:description",
        content:
          "Recetas dulces y saladas, fáciles de preparar, para disfrutar tu freidora de aire todos los días.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const benefits = [
  "Más de 200 recetas deliciosas para freidora de aire",
  "Menos tiempo en la cocina",
  "Recetas sencillas e ilustradas",
  "Desayunos, comidas, cenas y postres",
  "Más sabor y menos complicaciones",
  "Ideas nuevas para cada día",
  "Recetas para disfrutar en familia",
  "Acceso en el móvil o para imprimir",
  "Preparaciones que mantienen limpia tu freidora",
];

const recipeImages = [
  recipe01,
  recipe02,
  recipe03,
  recipe04,
  recipe05,
  recipe06,
  recipe07,
  recipe08,
  recipe09,
  recipe10,
  recipe11,
  recipe12,
];

const recipeCategories = [
  "Desayunos ligeros · 50 recetas",
  "Panes, pasteles y masas sin gluten · 55 recetas",
  "Comidas y cenas prácticas · 70 recetas",
  "Aperitivos y bocados saludables · 50 recetas",
  "Postres sin azúcar · 65 recetas",
  "Recetas cremosas sin lactosa · 35 recetas",
  "Salsas, cremas y acompañamientos · 25 recetas",
  "Bebidas, batidos y extras · 15 recetas",
];

const perfectFor = [
  "Tienes una freidora de aire y la usas poco",
  "Siempre preparas las mismas recetas",
  "Quieres cocinar sin complicaciones",
  "A veces no sabes qué preparar",
  "Buscas recetas rápidas para el día a día",
  "Quieres variar sin gastar más",
  "Te encanta sorprender a toda la familia",
  "Quieres aprovechar mejor tu freidora de aire",
];

const bonuses = [
  {
    image: bonusShopping,
    title: "Lista de compras inteligente",
    text: "Cuatro semanas organizadas para ahorrar tiempo y dinero en el mercado.",
  },
  {
    image: bonusMenu,
    title: "Menú listo de 30 días",
    text: "Comidas, cenas, aperitivos y postres para que nunca te falten ideas.",
  },
  {
    image: bonusFreezing,
    title: "Guía de congelación y recalentado",
    text: "Consejos para conservar el sabor, la textura y la practicidad.",
  },
  {
    image: bonusSeasonings,
    title: "30 condimentos y salsas",
    text: "Combinaciones sencillas para darle nuevos sabores a tus recetas.",
  },
  {
    image: bonusQuickMeals,
    title: "50 recetas listas en 15 minutos",
    text: "Preparaciones rápidas, sabrosas y fáciles para los días ajetreados.",
  },
  {
    image: bonusRomantic,
    title: "Más de 40 cenas románticas",
    text: "Recetas especiales y fáciles para sorprender a quien quieres.",
  },
];

const reviews = [
  {
    initials: "AM",
    name: "Ana M.",
    date: "12 de marzo de 2025",
    text: "Solo usaba la freidora para hacer papas fritas. Con el libro descubrí que también puedo preparar pastel, pan de queso y hasta lasaña. ¡Ahora es mi electrodoméstico favorito!",
    image: reviewLasagna,
  },
  {
    initials: "JS",
    name: "Juliana S.",
    date: "3 de abril de 2025",
    text: "Lo compré por las recetas rápidas y ya preparé pollo crujiente, papas rústicas y brownie. Todo queda delicioso y casi no ensucia nada.",
    image: reviewChicken,
  },
  {
    initials: "CF",
    name: "Camila F.",
    date: "28 de marzo de 2025",
    text: "Mi freidora llevaba meses guardada. Ahora la uso todos los días. Las recetas para el desayuno y la merienda salvaron mi rutina.",
    image: reviewSandwich,
  },
  {
    initials: "PR",
    name: "Patricia R.",
    date: "18 de febrero de 2025",
    text: "A mi hija le encantan los postres en la freidora de aire. Preparamos galletas, magdalenas y hasta pan de miel juntas. ¡Quedan buenísimos!",
    image: reviewMuffin,
  },
  {
    initials: "RB",
    name: "Renata B.",
    date: "5 de abril de 2025",
    text: "Las recetas están muy bien explicadas y no piden ingredientes difíciles. Las croquetas de mandioca fueron un éxito en la reunión familiar.",
    image: reviewCoxinha,
  },
];

const questions = [
  {
    question: "¿Las recetas quedan realmente ricas?",
    answer:
      "Sí. Están pensadas para la freidora de aire y buscan conservar el sabor y una textura crujiente, sin necesidad de usar mucho aceite.",
  },
  {
    question: "¿Funciona con cualquier modelo de freidora de aire?",
    answer:
      "Sí. Las recetas se preparan en cualquier modelo. Solo ajusta el tiempo y la temperatura si tu aparato lo necesita.",
  },
  {
    question: "¿Necesito comprar ingredientes caros o difíciles de encontrar?",
    answer:
      "No. La mayoría de las recetas utiliza ingredientes accesibles y fáciles de encontrar en tiendas y supermercados.",
  },
  {
    question: "¿Las recetas son para toda la familia?",
    answer:
      "Sí. Incluyen opciones dulces y saladas para desayunos, comidas, cenas, aperitivos y postres.",
  },
  {
    question: "¿Son recetas sencillas de preparar?",
    answer:
      "Sí. El material es práctico para el día a día, con pasos directos e ingredientes organizados.",
  },
  {
    question: "¿Tengo que saber cocinar para aprovecharlas?",
    answer:
      "No. El contenido es didáctico y está pensado para que también puedan seguirlo quienes están empezando.",
  },
  {
    question: "¿Las recetas ensucian mucho la freidora?",
    answer:
      "Se eligieron preparaciones prácticas que ayudan a mantener limpia la freidora y evitan que la comida se pegue demasiado.",
  },
  {
    question: "¿Cómo recibiré el producto?",
    answer:
      "Después de la compra, recibes el acceso por correo electrónico. Puedes abrir el material en el móvil, el ordenador o imprimirlo.",
  },
  {
    question: "¿Y si no me gusta?",
    answer:
      "Tienes 15 días de garantía. Si no quedas satisfecho, puedes pedir el reembolso dentro de ese plazo.",
  },
  {
    question: "¿Por cuánto tiempo tendré acceso?",
    answer: "El acceso es de por vida. Puedes consultar las recetas cuando quieras.",
  },
];

function GeneralCta({ label }: { label: string }) {
  return (
    <Button asChild size="lg" className="cta-button">
      <a href={GENERAL_CTA_TARGET}>
        {label}
        <ArrowRight aria-hidden="true" />
      </a>
    </Button>
  );
}

function Index() {
  return (
    <main className="sales-page">
      <div className="promo-strip">
        <span>⏰ Promoción especial por tiempo limitado · Acceso inmediato</span>
      </div>

      <section className="sales-hero page-container">
        <h1 className="hero-title">+200 Recetas Deliciosas en la Freidora de Aire</h1>
        <p className="hero-subtitle">
          Recetas prácticas para aprovechar tu freidora de aire todos los días, sin caer en la
          rutina.
        </p>
        <SafeImage
          className="hero-image"
          src={heroImage.url}
          alt="Chef Luana presenta el recetario de más de 200 recetas para freidora de aire"
          fallbackLabel="Recetario para freidora de aire"
        />
        <p className="hero-promise">
          Recetas dulces y saladas para variar tus comidas sin complicarte y disfrutar más de tu
          freidora de aire.
        </p>
        <div className="center-action">
          <GeneralCta label="Quiero las 200 recetas" />
        </div>
        <p className="secure-note">
          📱 Acceso inmediato · 🔒 Compra segura · 🛡️ 15 días de garantía
        </p>
      </section>

      <section className="section-block section-tint">
        <div className="page-container">
          <h2 className="section-title">Beneficios del producto</h2>
          <div className="feature-grid">
            {benefits.map((benefit) => (
              <div className="feature-item" key={benefit}>
                <CircleCheck className="feature-mark" aria-hidden="true" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
          <div className="center-action">
            <GeneralCta label="Obtener mis recetas" />
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="page-container">
          <h2 className="section-title">Mira algunas recetas que vas a aprender</h2>
          <p className="section-copy">
            Ideas dulces y saladas para inspirarte cada día en la cocina.
          </p>
          <div className="recipe-grid">
            {recipeImages.map((recipe, index) => (
              <SafeImage
                className="recipe-image"
                src={recipe.url}
                alt={`Receta ${index + 1} para freidora de aire`}
                key={recipe.url}
                loading="lazy"
              />
            ))}
          </div>
          <div className="center-action">
            <GeneralCta label="Quiero aprender estas recetas" />
          </div>
        </div>
      </section>

      <section className="section-block section-tint">
        <div className="page-container">
          <h2 className="section-title">¡Y 188 recetas más de Chef Luana!</h2>
          <p className="section-copy">
            Recetas organizadas en categorías completas para encontrar tu próxima favorita.
          </p>
          <SafeImage
            className="showcase-image"
            src={recipeShowcase.url}
            alt="Mosaico con más recetas para freidora de aire"
            loading="lazy"
          />
          <h3 className="section-title section-subtitle">Categorías para cada momento</h3>
          <div className="category-grid">
            {recipeCategories.map((category) => (
              <div className="category-item" key={category}>
                <Utensils aria-hidden="true" />
                <span>{category}</span>
              </div>
            ))}
          </div>
          <div className="center-action">
            <GeneralCta label="Quiero todas las recetas" />
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="page-container">
          <h2 className="section-title">Este recetario es perfecto para ti si...</h2>
          <ul className="fit-list">
            {perfectFor.map((reason) => (
              <li key={reason}>
                <Check aria-hidden="true" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <div className="center-action">
            <GeneralCta label="Comenzar ahora" />
          </div>
        </div>
      </section>

      <section className="section-block section-tint">
        <div className="page-container">
          <div className="gift-heading">
            <span className="gift-kicker">
              <Gift aria-hidden="true" /> Regalo especial
            </span>
            <h2 className="section-title">Compra hoy y recibe 6 bonos exclusivos</h2>
          </div>
          <div className="bonus-grid">
            {bonuses.map((bonus, index) => (
              <article className="bonus-item" key={bonus.title}>
                <SafeImage
                  className="bonus-cover"
                  src={bonus.image.url}
                  alt={bonus.title}
                  loading="lazy"
                />
                <div className="bonus-body">
                  <span className="bonus-label">BONO {index + 1}</span>
                  <h3 className="bonus-title">{bonus.title}</h3>
                  <p className="bonus-copy">{bonus.text}</p>
                  <span className="bonus-free">
                    <BadgeCheck aria-hidden="true" /> Incluido sin costo adicional
                  </span>
                </div>
              </article>
            ))}
          </div>
          <p className="bonus-total">¡Todos los bonos están incluidos!</p>
          <div className="center-action">
            <GeneralCta label="Obtener acceso" />
          </div>
        </div>
      </section>

      <section className="section-block pricing-section" id={PRICE_SECTION_ID}>
        <div className="page-container">
          <h2 className="section-title">Elige tu opción</h2>
          <p className="section-copy">Oferta especial por tiempo limitado · Acceso inmediato</p>
          <div className="pricing-grid">
            {PURCHASE_OPTIONS.map((option, index) => {
              const isComplete = index === 1;
              const features = isComplete
                ? [
                    "365 recetas especiales para freidora de aire",
                    "Desayunos, comidas, cenas y postres",
                    "Recetas para toda la familia",
                    "Preparaciones que mantienen limpia tu freidora",
                    "Acceso de por vida",
                    "Entrega inmediata por correo electrónico",
                    "Los 6 bonos exclusivos incluidos",
                  ]
                : [
                    "200 recetas deliciosas para freidora de aire",
                    "Preparaciones que mantienen limpia tu freidora",
                    "Acceso de por vida",
                    "Entrega inmediata por correo electrónico",
                  ];

              return (
                <article
                  className={`price-option${isComplete ? " price-option-featured" : ""}`}
                  key={option.price}
                >
                  {isComplete && <span className="popular-label">🔥 La más elegida</span>}
                  <h3 className="price-title">{option.title}</h3>
                  <p className="price-subtitle">
                    {isComplete
                      ? "+365 recetas especiales y 6 bonos exclusivos"
                      : "+200 recetas deliciosas para disfrutar cada día"}
                  </p>
                  <ul className="price-features">
                    {features.map((feature) => (
                      <li key={feature}>
                        <Check aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="price-amount">{option.price}</div>
                  <Button asChild size="lg" className="cta-button checkout-button">
                    <a
                      href={option.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Comprar ${option.title} por ${option.price}`}
                    >
                      <ShoppingBag aria-hidden="true" /> Comprar ahora
                    </a>
                  </Button>
                  <p className="secure-note">🔒 Pago seguro · Acceso inmediato</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="page-container">
          <h2 className="rating-headline">Más de 3.500 personas ya mejoraron su rutina</h2>
          <p className="section-copy">Mira lo que cuentan quienes ya recibieron sus recetas.</p>
          <div className="rating-summary">
            <strong>4,9</strong>
            <span className="rating-stars" aria-label="5 de 5 estrellas">
              ★★★★★
            </span>
            <span>3.541 opiniones</span>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <article className="review-item" key={review.initials}>
                <div className="rating-stars" aria-label="5 de 5 estrellas">
                  ★★★★★
                </div>
                <div className="review-person">
                  <span className="review-avatar">{review.initials}</span>
                  <span>
                    <span className="review-name">{review.name}</span>
                    <span className="review-date">{review.date}</span>
                  </span>
                </div>
                <p className="review-copy">{review.text}</p>
                <SafeImage
                  className="review-photo"
                  src={review.image.url}
                  alt={`Receta preparada por ${review.name}`}
                  loading="lazy"
                />
                <p className="secure-note">🤍 Me gusta · 💬 Comentar</p>
              </article>
            ))}
          </div>
          <div className="center-action">
            <GeneralCta label="Quiero mis recetas" />
          </div>
        </div>
      </section>

      <section className="section-block warranty-band">
        <div className="page-container warranty-inner">
          <ShieldCheck className="warranty-icon" size={72} aria-hidden="true" />
          <div>
            <span className="gift-kicker">🛡️ Compra sin riesgo</span>
            <h2 className="warranty-title">Garantía incondicional de 15 días</h2>
            <p className="warranty-copy">
              Prueba las recetas durante 15 días. Si no quedas completamente satisfecho, puedes
              solicitar la devolución de tu dinero.
            </p>
            <div className="center-action">
              <GeneralCta label="Quiero comprar con seguridad" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-block section-tint">
        <div className="page-container">
          <h2 className="section-title">Así recibirás tus recetas</h2>
          <p className="section-copy">Acceso liberado al instante, a tu manera.</p>
          <div className="delivery-grid">
            <div className="delivery-item">
              <span className="delivery-icon">
                <Smartphone aria-hidden="true" />
              </span>
              <h3 className="delivery-title">En el móvil</h3>
              <p className="delivery-copy">Consulta tus recetas donde quieras</p>
            </div>
            <div className="delivery-item">
              <span className="delivery-icon">
                <Monitor aria-hidden="true" />
              </span>
              <h3 className="delivery-title">En el ordenador</h3>
              <p className="delivery-copy">Sigue los pasos en una pantalla grande</p>
            </div>
            <div className="delivery-item">
              <span className="delivery-icon">
                <Printer aria-hidden="true" />
              </span>
              <h3 className="delivery-title">Para imprimir</h3>
              <p className="delivery-copy">Prepara tu propio cuaderno de recetas</p>
            </div>
            <div className="delivery-item">
              <span className="delivery-icon">
                <Clock3 aria-hidden="true" />
              </span>
              <h3 className="delivery-title">Envío inmediato</h3>
              <p className="delivery-copy">Acceso disponible en segundos</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="page-container">
          <span className="gift-kicker gift-kicker-centered">Preguntas frecuentes</span>
          <h2 className="section-title">Dudas frecuentes</h2>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question} open={index === 0}>
                <summary className="faq-question">{item.question}</summary>
                <p className="faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="center-action">
            <GeneralCta label="Ver oferta" />
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <div className="page-container">Chef Luana · Recetas para disfrutar cada día.</div>
      </footer>
    </main>
  );
}
