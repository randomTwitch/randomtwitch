// this code runs in browser; the .js files are in this repo
(async () => {
    const script = document.createElement('script');
    script.src='https://randomtwitch.github.io/randomtwitch/viaJs.js';
    script.async = true;
    document.head.appendChild(script);
})();
