// ==UserScript==
// @name         youtubeSeeker
// @namespace    https://viayoo.com/mi986e
// @version      0.1
// @description  timeSlider
// @author       You
// @run-at       document-end
// @match        https://*.youtube.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Your code here...
})();
(async () => {
    var durl = document.URL; var regex = /https\:\/\/[a-z]*\.youtube\.com\/[a-z]*/;
    if ( regex.test(durl) )
    {
        var vel = document.querySelector('video');
        vel.addEventListener('seeked', () => {
            //document.cookie = '' + durl + '=' + vel.currentTime + '; max-age=2592000; path=/; SameSite=Lax; Secure';
            //document.cookie = '' + durl + '=' + vel.currentTime + '; max-age=-1; path=/; SameSite=Lax; Secure';
            //document.cookie = '##yc=' + vel.currentTime + '; max-age=2592000; path=/; SameSite=Lax; Secure';
            document.cookie = '#$#' + durl + '=' + '#$#' + vel.currentTime + '; max-age=2592000; path=/; SameSite=Lax; Secure';
            //alert(document.cookie);
        });
        var dc = document.cookie; // null terminated string with semi colons at end
        //var seekTime = dc.search(/\#\#yc\=/g); var seekTime = dc.substring(seekTime); // all cookies after ##... with semicolons
        //var seekTime = seekTime.substring(seekTime.search(/\;/),-99); // required cookie
        //var seekTime = seekTime.substring(seekTime.search(/\=/),+99); // contains = at start
        //var seekTime = seekTime.slice(1,99); vel.currentTime = seekTime;

        var seekTime = dc.search(/\#\$\#https/g); var seekTime = dc.substring(seekTime); // all cookies after ##... with semicolons
        var seekTime = seekTime.substring(seekTime.search(/\;/),-99); // required cookie
        var splitStringArray = seekTime.split("#$#"); var surl = splitStringArray[1].slice(0,splitStringArray[1].length-1);
        if ( surl === document.URL ) vel.currentTime = splitStringArray[2];
        //alert(surl+' '+splitStringArray[2]);
        vel.addEventListener('ended', (event) => {
            if ( dc.includes(surl) )
                document.cookie = '#$#' + durl + '=' + '#$#' + vel.currentTime + '; max-age=-1; path=/; SameSite=Lax; Secure';
                document.exitFullscreen();
                //alert(document.cookie);
        });
        //alert(document.cookie);
    }
    //document.cookie = "userTheme=dark; max-age=2592000; path=/; SameSite=Lax; Secure";
})();
