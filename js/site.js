(function(){
  // never shown inside another site's frame
  if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display='none'}}
  var h=document.documentElement, L=localStorage;
  function setLang(l){h.lang=l;h.dir=l=='ar'?'rtl':'ltr';document.getElementById('langBtn').textContent=l=='ar'?'English':'عربي';L.setItem('akad_lang',l)}
  function setTheme(t){if(t=='light')h.setAttribute('data-theme','light');else h.removeAttribute('data-theme');document.getElementById('themeBtn').textContent=t=='light'?'☾':'☀';L.setItem('akad_theme',t)}
  setLang(L.getItem('akad_lang')||((navigator.language||'').indexOf('ar')==0?'ar':'ar'));
  setTheme(L.getItem('akad_theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
  document.getElementById('langBtn').onclick=function(){setLang(h.lang=='ar'?'en':'ar')};
  document.getElementById('themeBtn').onclick=function(){setTheme(h.getAttribute('data-theme')=='light'?'dark':'light')};
  document.getElementById('yr').textContent=new Date().getFullYear();
  // the newest APK straight from the update file the app itself reads
  fetch('https://api.github.com/repos/noureldeen8647/AKAD-App/releases?per_page=10').then(function(r){return r.json()}).then(function(rs){
    for(var i=0;i<rs.length;i++){var a=(rs[i].assets||[]).filter(function(x){return /\.apk$/.test(x.name)})[0];if(a){document.getElementById('apk').href=a.browser_download_url;return}}
  }).catch(function(){});
})();
