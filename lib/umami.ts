/**
 * Besøgsstatistik med vores egen Umami (stats.mahoje.dk): ingen cookies, og kun sidevisninger.
 * Svar og resultat fra testen bliver i browseren og må aldrig sendes hertil.
 */
export const UMAMI_SRC = "https://stats.mahoje.dk/s.js";
export const UMAMI_WEBSITE_ID = "592d4c36-1726-48e3-be24-35f54f02d643";
// Trackeren tier på alle andre værter, så lokal kørsel og testadresser tæller ikke med.
export const UMAMI_DOMAINS = "mbti.holstjensen.nu,test.holstjensen.nu";

/**
 * Umami sender hele adressen. Her beholdes kun stien samt utm_* og ref, og henvisningen
 * skæres til uden parametre. Samme adresse to gange i træk tæller én gang.
 */
export const UMAMI_BEFORE_SEND = `(function () {
  var last = null;
  window.umamiBeforeSend = function (type, payload) {
    try {
      var u = new URL(payload.url, location.origin), keep = new URLSearchParams();
      u.searchParams.forEach(function (v, k) { if (/^utm_/i.test(k) || k.toLowerCase() === 'ref') keep.set(k, v); });
      var q = keep.toString();
      payload.url = u.pathname + (q ? '?' + q : '');
    } catch (e) { return false; }
    if (payload.referrer) {
      try {
        var r = new URL(payload.referrer, location.origin);
        payload.referrer = r.origin === location.origin ? r.pathname : r.origin + r.pathname;
      } catch (e) { delete payload.referrer; }
    }
    if (!payload.name) { if (payload.url === last) return false; last = payload.url; }
    return payload;
  };
})();`;
