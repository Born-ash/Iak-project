var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

$(window).resize(function () {
    var newWidth = $win.width();
    var newHeight = $win.height();
    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

(function ($) {
    $.fn.typewriter = function () {
        this.each(function () {
            var $ele = $(this), str = $ele.html(), progress = 0;
            $ele.html('');
            var timer = setInterval(function () {
                var current = str.substr(progress, 1);
                if (current == '<') {
                    progress = str.indexOf('>', progress) + 1;
                } else {
                    progress++;
                }
                $ele.html(str.substring(0, progress) + (progress & 1 ? '_' : ''));
                if (progress >= str.length) {
                    clearInterval(timer);
                }
            }, 75);
        });
        return this;
    };
})(jQuery);

function timeElapse(date) {

    var current = new Date();
    var diff = current.getTime() - date.getTime();

    var totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    var totalHours = Math.floor(diff / (1000 * 60 * 60));
    var totalMinutes = Math.floor(diff / (1000 * 60));
    var totalSeconds = Math.floor(diff / 1000);

    var result =
        "<span class=\"digit\">" + totalDays + "</span> días — " +
        "<span class=\"digit\">" + totalHours.toLocaleString() + "</span> horas — " +
        "<span class=\"digit\">" + totalMinutes.toLocaleString() + "</span> minutos — " +
        "<span class=\"digit\">" + totalSeconds.toLocaleString() + "</span> segundos";

    $("#clock").html(result);
}
