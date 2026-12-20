
/* Christmas closure popup 2026 — auto-expires 6 Jan 2027. Remove after 6 Jan: delete this block (A2Z: end of assets/app.js; Neerabup: inline block in index.html; CBD: /assets/christmas-popup.js + script tag). */
(function(){
  try{
    var now=new Date();
    if(now>=new Date('2027-01-06T00:00:00+08:00'))return;
    if(sessionStorage.getItem('christmas-popup-2026'))return;
    sessionStorage.setItem('christmas-popup-2026','1');
  }catch(e){}
  function show(){
    if(document.getElementById('christmas-popup'))return;
    var accent='#f5b301', dark='#1c1c1c';
    var wrap=document.createElement('div');
    wrap.id='christmas-popup';
    wrap.setAttribute('role','dialog'); wrap.setAttribute('aria-modal','true');
    wrap.setAttribute('aria-label','Christmas closure notice');
    wrap.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(10,10,10,.62);font-family:Arial,Helvetica,sans-serif;box-sizing:border-box';
    wrap.innerHTML=
      '<div style="position:relative;max-width:460px;width:100%;background:#fff;border-radius:24px;padding:30px 26px 26px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35);box-sizing:border-box;border-top:6px solid '+accent+'">'
      +'<button type="button" aria-label="Close" id="christmas-popup-close" style="position:absolute;top:10px;right:12px;border:0;background:#f1f1f1;color:#333;width:34px;height:34px;border-radius:50%;font-size:19px;line-height:1;cursor:pointer">&times;</button>'
      +'<img src="/assets/logo.webp" alt="CBD Scrap Car Removal" style="height:56px;width:auto;max-width:220px;object-fit:contain;margin:0 auto 4px;display:block;border-radius:12px">'
      +'<div style="font-size:12px;letter-spacing:2.5px;font-weight:700;color:'+accent+';text-transform:uppercase;margin:6px 0 8px">&#127876; Season&rsquo;s Greetings &#127876;</div>'
      +'<h2 style="margin:0 0 10px;font-size:25px;line-height:1.25;color:'+dark+'">Merry Christmas &amp; Happy New Year<br>from CBD Scrap Car Removal</h2><div style="font-size:17px;font-weight:700;color:'+dark+';margin:0 0 12px">Closed to the public<br>21 December &ndash; 5 January</div>'
      +'<p style="margin:0 0 12px;font-size:16px;line-height:1.55;color:#444">CBD Scrap Car Removal will be closed to the public from <strong>Monday 21 December 2026</strong> and will reopen on <strong>Wednesday 6 January 2027</strong>.</p>'
      +'<p style="margin:0 0 20px;font-size:16px;line-height:1.55;color:#444">We are <strong>still attending calls and collecting cars</strong> throughout the break &mdash; so please don&rsquo;t hesitate to get in touch.</p>'
      +'<a href="tel:+61475625766" style="display:block;background:'+accent+';color:#fff;text-decoration:none;font-weight:700;font-size:17px;padding:14px 18px;border-radius:999px;margin-bottom:10px">Call 0475 625 766</a>'
      +'<a href="/contact" id="christmas-popup-quote" style="display:block;background:#fff;color:'+dark+';text-decoration:none;font-weight:700;font-size:16px;padding:13px 18px;border-radius:999px;border:2px solid '+dark+'">Request a Free Quote</a>'
      +'<p style="margin:16px 0 0;font-size:13px;color:#888">Thank you for your support this year &mdash; we look forward to helping you in 2027!</p>'
      +'</div>';
    document.body.appendChild(wrap);
    function close(){ if(wrap.parentNode)wrap.parentNode.removeChild(wrap); }
    document.getElementById('christmas-popup-close').addEventListener('click',close);
    wrap.addEventListener('click',function(ev){ if(ev.target===wrap)close(); });
    document.addEventListener('keydown',function(ev){ if(ev.key==='Escape')close(); });
    setTimeout(close,15000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(show,600);});
  else setTimeout(show,600);
})();
