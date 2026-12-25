(() => {
  'use strict';
  const id = 'G-H350LMW386';
  const key = 'justsid.analytics.v1';
  let choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const settings = document.getElementById('analytics-settings');
  const panel = document.createElement('section');
  panel.className = 'analytics-panel';
  panel.id = 'analytics-panel';
  panel.setAttribute('aria-label','Analytics preferences');
  panel.innerHTML = '<p><strong>Help me understand what people enjoy reading.</strong> With your permission, this journal uses Google Analytics to measure visits and reading activity. No ads. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a>.</p><div class="analytics-actions"><button type="button" data-choice="no">No thanks</button><button type="button" data-choice="yes">Allow analytics</button></div>';
  panel.hidden = true;
  document.body.append(panel);
  settings.setAttribute('aria-controls',panel.id);
  const show = (visible) => { panel.hidden = !visible; settings.setAttribute('aria-expanded',String(visible)); };
  const enable = () => {
    window['ga-disable-'+id] = false;
    if (loaded) { window.gtag('consent','update',{analytics_storage:'granted'}); return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    const loc = new URL(location.origin+location.pathname);
    const input = new URLSearchParams(location.search);
    for (const k of ['utm_source','utm_medium','utm_campaign']) {
      const v = input.get(k);
      if (v && /^[a-z0-9_.-]{1,80}$/i.test(v)) loc.searchParams.set(k,v);
    }
    let ref = '';
    try { if(document.referrer) ref = new URL(document.referrer).origin+'/'; } catch(_) {}
    window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:loc.href,page_referrer:ref});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  };
  const disable = () => {
    window['ga-disable-'+id] = true;
    if (loaded) window.gtag('consent','update',{analytics_storage:'denied'});
    for (const name of ['_ga','_ga_'+id.slice(2)]) {
      document.cookie = name+'=; Max-Age=0; path=/; SameSite=Lax; Secure';
      document.cookie = name+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax; Secure';
    }
  };
  panel.addEventListener('click',event=>{
    const button = event.target.closest('button[data-choice]');
    if (!button) return;
    choice = button.dataset.choice;
    try { localStorage.setItem(key,choice); } catch (_) {}
    if(choice === 'yes') enable(); else disable();
    show(false);
    settings.focus({preventScroll:true});
  });
  settings.addEventListener('click',()=>show(panel.hidden));
  if(choice === 'yes') enable();
  else if(choice !== 'no') show(true);
  else disable();
})();
