import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: "en",
    debug: true,
    resources: {
      en: {
        translation: {
          are_you_21: "Are you 21 years of age or older?",
          footer_text: "Imported by Central Beer Import & Export, Inc., Miami, Florida. For people over 21 years old. Drink responsibly",
          sorry: "Sorry",
          age_check_question: "Are you 21 years old or older?",
          yes: "Yes",
          no: "No",
          older_21_years: "This application is only for people over 21 years old.",
          back: "Return to",
          age: "Age",
          store_locator: "Store locator",
          search_locator: "Search for locations",
          find_store: "Find stores near me",
          search_for_location: "Search by location",
          search: "Search",
          geolocation_permission: "Geolocation permission blocked",
          error_location: "An error occurred while trying to access your location.",
          address: "Address",
          class_trade: "Trade class",
          chain: "Chain",
          distance: "Distance",
          go_there: "Go there",
          privacy_police:"Privacy Police"
        }
      },
      es: {
        translation: {
          are_you_21: "¿Tienes 21 años o más?",
          footer_text: "Importado por Central Beer Import &amp; Export, Inc., Miami, Florida. Para mayores de 21 años. Beba con responsabilidad",
          sorry: "Lo sentimos",
          age_check_question: "¿Tienes 21 años o más?",
          yes: "Sí",
          no: "No",
          older_21_years: "Esta aplicación es sólo para mayores de 21 años.",
          back: "Regresar",
          age: "Edad",
          store_locator: "Localizador de tiendas",
          search_locator: "Búsqueda de lugares",
          find_store: "Encontrar tiendas cerca de mí",
          search_for_location: "Buscar por ubicación",
          search: "Busqueda",
          geolocation_permission: "Permiso de geolocalización bloqueado",
          error_location: "Se ha producido un error al intentar acceder a tu ubicación.",
          address: "Direccion",
          class_trade: "Clase de comercio",
          chain: "Cadena",
          distance: "Distancia",
          go_there: "Ir allí",
            privacy_police:"Politicas y Privacidad"
        }
      }
    },
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false  // Asegúrate de que useSuspense esté configurado adecuadamente
    }
  });

export default i18n;
