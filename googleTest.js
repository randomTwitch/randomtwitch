// ==UserScript==
// @name         googleTest
// @namespace    https://viayoo.com/wn4z2e
// @version      0.1
// @description  try to take over the world!
// @author       You
// @run-at       document-end
// @match        https://*.google.com/
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Your code here...
    // const bel2 = document.querySelector('#body#head');
    
    var sel = document.createElement("style"); sel.innerText = ".pStyle { color: #2a75d3; font-size: 1.2rem; font-weight: bold; }";
    var hel = document.head; hel.appendChild(sel);

    const del = document.createElement("div"); //del.style.position = "relative"; del.style.zIndex = "1";
    const pel = document.createElement("p"); //pel.style.position = "relative"; pel.style.zIndex = "2";
    pel.innerText = "test"; pel.className = "pStyle"; pel.id = "pid";
    del.appendChild(pel);
    const bel = document.body; //bel.style.position = "relative"; bel.style.zIndex = "0";
    bel.appendChild(del); bel.prepend(del);
    // del.style.transform = "translate(50px, 100px)";
    // document.body.appendChild(del);
    // bel2.appendChild(del); bel2.prepend(del);
    alert(bel.innerText);
})();

(async () => {
    var pel = document.getElementById("pid"); await setTimeout( () => pel.removeAttribute("class"),10000);
    var durl = document.URL; var regex = /https\:\/\/www\.google\.com\//
    if ( regex.test(durl) )
    {
        alert(document.URL);
    }

    const script = document.createElement('script');
    script.src='https://randomtwitch.github.io/randomtwitch/viaJs.js';
    script.async = true;
    document.head.appendChild(script);
})();

window.onload = function() {
    alert("test");
};
