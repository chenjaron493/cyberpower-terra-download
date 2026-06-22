(function () {
  "use strict";

  var LINKS = {
    ios: "https://apps.apple.com/tw/app/cyberpower-terra/id1351652216",
    ipad: "https://apps.apple.com/tw/app/cyberpower-terra/id1351652216?platform=ipad",
    android: "https://play.google.com/store/apps/details?id=com.cyberpower.terra",
    pc: "https://terra.cyberpower.com/"
  };

  function getDeviceTarget() {
    var userAgent = navigator.userAgent || "";
    var platform = navigator.platform || "";
    var maxTouchPoints = navigator.maxTouchPoints || 0;

    var isiPad =
      /iPad/i.test(userAgent) ||
      (platform === "MacIntel" && maxTouchPoints > 1);

    if (isiPad) {
      return {
        name: "iPad",
        url: LINKS.ipad
      };
    }

    if (/iPhone|iPod/i.test(userAgent)) {
      return {
        name: "iPhone / iOS",
        url: LINKS.ios
      };
    }

    if (/Android/i.test(userAgent)) {
      return {
        name: "Android",
        url: LINKS.android
      };
    }

    return {
      name: "PC",
      url: LINKS.pc
    };
  }

  function redirectToTarget(target) {
    var statusMessage = document.getElementById("status-message");

    if (statusMessage) {
      statusMessage.textContent =
        "Opening the " + target.name + " download page. If nothing happens, choose a button below.";
    }

    window.setTimeout(function () {
      window.location.replace(target.url);
    }, 700);
  }

  redirectToTarget(getDeviceTarget());
})();
