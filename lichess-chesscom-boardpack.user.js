// ==UserScript==
// @name         Lichess Chess.com Boardpack
// @namespace    https://github.com/Puhhh/lichess-chesscom-style
// @version      0.1.3
// @description  Replace the Lichess board texture with a Chess.com-style board.
// @author       Puhhh
// @updateURL    https://raw.githubusercontent.com/Puhhh/lichess-chesscom-style/main/lichess-chesscom-boardpack.user.js
// @downloadURL  https://raw.githubusercontent.com/Puhhh/lichess-chesscom-style/main/lichess-chesscom-boardpack.user.js
// @match        https://lichess.org/*
// @match        https://*.lichess.org/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const STYLE_ID = 'lichess-chesscom-boardpack-style';
  const BOARD_THEME = 'brown';
  const BOARD_SIZE = 200;
  const chessComBoards = 'https://images.chesscomfiles.com/chess-themes/boards/';

  const BOARD_MAP = Object.freeze({
    brown: {
      200: `${chessComBoards}brown/200.png`,
    },
  });

  function boardUrl(theme = BOARD_THEME, size = BOARD_SIZE) {
    return BOARD_MAP[theme]?.[size];
  }

  function isLichessHost(hostname) {
    return hostname === 'lichess.org' || hostname.endsWith('.lichess.org');
  }

  function boardCss(url) {
    // Lichess replaces the HTML class attribute when applying its theme.
    // Keep specificity without depending on classes on that element.
    return `
:root:root:root cg-board::before,
:root:root:root .is2d cg-board::before {
  background-image: url("${url}") !important;
  background-size: cover !important;
  background-position: center !important;
}
`;
  }

  function removeLichessBoardPreload() {
    document
      .querySelectorAll('link[rel="preload"][href*="/assets/hashed/brown."]')
      .forEach((link) => link.remove());
  }

  function installBoardTheme() {
    if (!isLichessHost(window.location.hostname)) return false;

    const url = boardUrl();
    if (!url) return false;

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      (document.head || document.documentElement).appendChild(style);
    }

    style.textContent = boardCss(url);
    return true;
  }

  removeLichessBoardPreload();
  installBoardTheme();
  window.addEventListener('DOMContentLoaded', installBoardTheme, { once: true });
  window.addEventListener('load', installBoardTheme, { once: true });
})();
