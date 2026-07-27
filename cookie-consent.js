// Simple cookie consent script for Adeptskil
(function(){
    var cookieName = 'adeptskil_cookie_consent';
    function readCookie(name){
        var match = document.cookie.match(new RegExp('(^| )'+name+'=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : null;
    }
    function setCookie(name, value, days){
        var d = new Date();
        d.setTime(d.getTime() + (days*24*60*60*1000));
        var expires = 'expires=' + d.toUTCString();
        var sameSite = 'SameSite=Lax';
        var secure = (location.protocol === 'https:') ? ';Secure' : '';
        // Path=/ so it applies site-wide
        document.cookie = name + '=' + encodeURIComponent(value) + '; ' + expires + '; path=/; ' + sameSite + secure;
    }

    function createBanner(){
        var banner = document.createElement('div');
        banner.id = 'cookie-consent-banner';
        banner.style.position = 'fixed';
        banner.style.left = '16px';
        banner.style.right = '16px';
        banner.style.bottom = '16px';
        banner.style.background = 'rgba(17,24,39,0.98)';
        banner.style.color = '#fff';
        banner.style.padding = '14px 16px';
        banner.style.borderRadius = '10px';
        banner.style.boxShadow = '0 6px 18px rgba(2,6,23,0.4)';
        banner.style.zIndex = 99999;
        banner.style.display = 'flex';
        banner.style.alignItems = 'center';
        banner.style.gap = '12px';

        var text = document.createElement('div');
        text.style.flex = '1';
        text.style.fontSize = '14px';
        text.textContent = 'We use a small cookie to remember your preferences. By continuing you agree to our use of cookies.';

        var btn = document.createElement('button');
        btn.textContent = 'Accept';
        btn.style.background = '#2563eb';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        btn.style.padding = '8px 12px';
        btn.style.borderRadius = '8px';
        btn.style.cursor = 'pointer';

        btn.addEventListener('click', function(){
            setCookie(cookieName, 'yes', 365);
            try{ banner.remove(); }catch(e){ banner.style.display='none'; }
        });

        banner.appendChild(text);
        banner.appendChild(btn);
        document.body.appendChild(banner);
    }

    // Initialize
    if(!readCookie(cookieName)){
        if(document.readyState === 'loading'){
            document.addEventListener('DOMContentLoaded', createBanner);
        } else {
            createBanner();
        }
    }
})();
