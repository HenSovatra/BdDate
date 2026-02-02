AOS.init();

const audio = $("#bgMusic")[0];

$(document).one("click touchstart", function () {
    audio.muted = false;
});

$(document).ready(function () {
    $("#event-one").on("click", function () {
        $("#dialog-one").modal("show");
    });
    $("#event-two").on("click", function () {
        $("#dialog-two").modal("show");
    });
    $("#event-three").on("click", function () {
        $("#dialog-three").modal("show");
    });
    $(document).one("click touchstart", function () {
        audio.play();
    });
});