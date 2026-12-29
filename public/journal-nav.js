const selector=document.querySelector('.languages')
selector.value=document.documentElement.lang
selector.onchange=()=>location.assign(document.querySelector('link[hreflang="'+selector.value+'"]').getAttribute('href').replace(/^https?:\/\/[^/]+/,''))
