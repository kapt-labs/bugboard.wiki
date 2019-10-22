// ==UserScript==
// @name         BugBoard Button
// @namespace    https://github.com/kapt-labs/bugboard/wiki
// @version      0.1
// @description  Add a link on BugHerd menu to BugBoard.
// @author       Corentin Bettiol <cb@kapt.mobi>
// @match        https://www.bugherd.com/organizations/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    let menu = document.getElementsByClassName('main-nav');

    let bugboard_button = document.createElement('li');
    let bugboard_link = document.createElement('a');
    let bugboard_img = new Image();

    bugboard_link.appendChild(bugboard_img);
    bugboard_button.appendChild(bugboard_link);
    menu[0].appendChild(bugboard_button);

    bugboard_img.src = "https://user-images.githubusercontent.com/45763865/67273728-4f6d3a00-f4bf-11e9-9e1b-03537898c918.png";
    bugboard_img.style = "background-color: #051636; box-shadow: 0 0 3px 2px #051636; border-radius: 3px; padding: 3px;";
    bugboard_link.href = "http://bugboard.kapt.mobi";

})();