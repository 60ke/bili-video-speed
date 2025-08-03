// ==UserScript==
// @name         Bilibili 自定义倍速播放增强
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  添加自定义倍速按钮（3x、4x、5x、6x）并保持倍速设置在页面刷新/换集后仍有效
// @author       ChatGPT
// @match        https://www.bilibili.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const customRates = [3, 4, 5, 6];
    const LOCAL_STORAGE_KEY = 'bilibili_custom_speed';

    function setPlaybackRate(rate) {
        const video = document.querySelector('video');
        if (video) {
            video.playbackRate = rate;
        }
    }

    function injectButtons() {
        const existing = document.querySelector('.custom-speed-added');
        if (existing) return;

        const speedPanel = document.querySelector('.bpx-player-ctrl-playbackrate-menu');
        if (!speedPanel) return;

        customRates.forEach(rate => {
            const li = document.createElement('li');
            li.className = 'bpx-player-ctrl-playbackrate-menu-item custom-speed-added';
            li.textContent = `${rate}x`;
            li.style.color = 'red';
            li.style.fontWeight = 'bold';

            li.addEventListener('click', () => {
                setPlaybackRate(rate);
                localStorage.setItem(LOCAL_STORAGE_KEY, rate.toString());
            });

            speedPanel.appendChild(li);
        });
    }

    function applySavedRate() {
        const savedRate = parseFloat(localStorage.getItem(LOCAL_STORAGE_KEY));
        if (!isNaN(savedRate)) {
            setPlaybackRate(savedRate);
        }
    }

    // 轮询：定期注入按钮 + 应用倍速 + 校验倍速
    setInterval(() => {
        injectButtons();
        const savedRate = parseFloat(localStorage.getItem(LOCAL_STORAGE_KEY));
        const video = document.querySelector('video');
        if (video && !isNaN(savedRate) && video.playbackRate !== savedRate) {
            video.playbackRate = savedRate;
        }
    }, 1000);
})();
