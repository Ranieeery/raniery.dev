import {
  defaultLocale,
  htmlLang,
  LOCALE_STORAGE_KEY,
  locales,
} from "@/i18n/config";

/**
 * Declares `preferred()`: the language saved by the switcher, otherwise the
 * first supported language in the browser's preferences, otherwise the default.
 */
const preferredLocale = `var supported=${JSON.stringify(locales)};
function preferred(){
var l=null;
try{l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)})}catch(e){}
if(supported.indexOf(l)>=0)return l;
var prefs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];
for(var i=0;i<prefs.length;i++){var p=String(prefs[i]).toLowerCase().split("-")[0];if(supported.indexOf(p)>=0)return p}
return ${JSON.stringify(defaultLocale)};
}`;

/** Inlined on `/`: sends the visitor to their preferred language. */
export const localeRedirectScript = `(function(){
${preferredLocale}
location.replace("/"+preferred()+location.search+location.hash);
})();`;

/**
 * Inlined at the end of the 404 page: keeps only the message in the language
 * of the URL (`/en/…`), or the preferred one when the URL has none.
 */
export const notFoundLocaleScript = `(function(){
${preferredLocale}
var tags=${JSON.stringify(htmlLang)},l=location.pathname.split("/")[1];
if(supported.indexOf(l)<0)l=preferred();
document.documentElement.lang=tags[l];
document.querySelectorAll("[data-not-found]").forEach(function(el){el.hidden=el.dataset.notFound!==l});
})();`;
