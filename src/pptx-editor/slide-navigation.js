/**
 * Slide Navigation PPTX editor sample
 */

this.default = function () {
    var container = document.getElementById('container');
    var editor = new ej.pptxeditor.PptxEditor({
        id: 'editor',
        theme: 'tailwind3',
        documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx',
        documentLoad: function () { sync(); },
        slideChange: function () { sync(); }
    }, container);

    var btnFirst = document.getElementById('btn-first');
    var btnPrev = document.getElementById('btn-prev');
    var btnNext = document.getElementById('btn-next');
    var btnLast = document.getElementById('btn-last');
    var slideInput = document.getElementById('slide-input');
    var slideTotal = document.getElementById('slide-total');

    function sync() {
        if (!editor) { return; }
        var current = editor.slideIndex + 1;
        var total = editor.slideCount;
        slideTotal.innerText = String(total);
        slideInput.value = String(current);

        var atFirst = current <= 1;
        var atLast = current >= total;
        var noSlides = total < 1;

        btnFirst.disabled = noSlides || atFirst;
        btnPrev.disabled = noSlides || atFirst;
        btnNext.disabled = noSlides || atLast;
        btnLast.disabled = noSlides || atLast;
        slideInput.disabled = noSlides;
    }

    function goTo(slideNumber) {
        if (!editor || editor.slideCount < 1 || isNaN(slideNumber)) {
            sync();
            return;
        }
        var clamped = Math.min(Math.max(Math.trunc(slideNumber), 1), editor.slideCount);
        editor.goToSlide(clamped - 1);
        sync();
    }

    btnFirst.addEventListener('click', function () { goTo(1); });
    btnPrev.addEventListener('click', function () { goTo(editor.slideIndex); });
    btnNext.addEventListener('click', function () { goTo(editor.slideIndex + 2); });
    btnLast.addEventListener('click', function () { goTo(editor.slideCount); });

    slideInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            goTo(parseInt(slideInput.value, 10));
        }
    });

    slideInput.addEventListener('blur', function () {
        goTo(parseInt(slideInput.value, 10));
    });
};
