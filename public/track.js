// Visitor counts and clicks, sent to PostHog. Runs only on the two live sites, never on a test copy.
(() => {
  const KEY = 'phc_nWBjPanDQkXxiZSagMfg65QEFsPa4Y9F5ruM86Bn494V'; // the public project key, safe to show
  const SITES = {
    'azmainhoss.me': () => Object.entries({
      top: 'Landing', products: 'Amar Circular', splendid: 'Splendid', markopolo: 'Markopolo AI', eu: 'EU Election Mission',
      bizmaestros: 'BizMaestros', brick: 'Brick wall', wins: 'Case competitions', supply: 'Supply chains', sessions: 'Sessions',
      club: 'Spartans', hello: 'Contact',
    }).map(([id, name]) => [document.querySelector('main #' + id), name]),
    'brick-web-gules.vercel.app': () => ['Opening', 'Story', 'Game', 'Features', 'Testimonials', 'Buy', 'Calculator', 'End']
      .map((name, i) => [document.querySelector('main')?.children[i], name]),
  };
  const chapters = SITES[location.hostname];
  if (!chapters || !KEY.startsWith('phc_')) return;

  // PostHog's own loader
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],o="init capture register opt_in_capturing opt_out_capturing has_opted_out_capturing set_config debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init(KEY, {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-08-30',
    person_profiles: 'identified_only', // visitors stay anonymous
    persistence: 'localStorage',        // no cookies
    respect_dnt: true,                  // skip people who ask not to be tracked
    disable_session_recording: true,    // no screen recordings
    disable_surveys: true,
  });

  // Which chapters people stop at: counted once per visit to the page, after a full second in view
  if (!('IntersectionObserver' in window)) return;
  const names = new Map(chapters().filter(([el]) => el)), waiting = new Map();
  const seen = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
    clearTimeout(waiting.get(target));
    if (isIntersecting) waiting.set(target, setTimeout(() => {
      seen.unobserve(target);
      posthog.capture('chapter seen', { chapter: names.get(target) });
    }, 1000));
  }), { rootMargin: '-49% -49% -49% -49%' });
  names.forEach((_, el) => seen.observe(el));
})();
