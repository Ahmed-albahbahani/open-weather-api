// import i18n from 'i18next';
// import { initReactI18next } from 'react-i18next';

// // the translations (the next section moves them into files)
// const resources = {
//   en: {
//     translation: {
//       welcome: 'Welcome to React and react-i18next'
//     }
//   },
//   fr: {
//     translation: {
//       welcome: 'Bienvenue à React et react-i18next'
//     }
//   }
// };

// i18n
//   .use(initReactI18next) // passes i18n down to react-i18next
//   .init({
//     resources,
//     lng: 'en', // if you're using a language detector, do not define lng
//     interpolation: {
//       // React escapes what it renders; escape t() output yourself
//       // before dangerouslySetInnerHTML
//       escapeValue: false
//     }
//   });

// export default i18n;



import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(Backend) // loads /locales/<language>/translation.json
  .use(LanguageDetector) // detects the user's language
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: true, // logs what i18next does; turn off in production
    interpolation: {
      // React escapes what it renders; escape t() output yourself
      // before dangerouslySetInnerHTML
      escapeValue: false
    }
  });

export default i18n;

// The previous configuration was using a custom backend to load translations from a specific path.
// and to use it we need in install the necessary packages for loading translations from a backend and detecting the user's language.
// npm install i18next-http-backend i18next-browser-languagedetector

