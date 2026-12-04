/**
 * SlideShow View PPTX editor sample
 */

this.default = function () {
    var container = document.getElementById('container');
    var host = document.getElementById('view-host');
    var editor = new ej.pptxeditor.PptxEditor({
        id: 'editor',
        theme: 'tailwind3',
        height: '100%',
        documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx',
        documentLoad: function () { startView(); }
    }, container);

    // The view overlay is moved into the presentation area and fullscreen is skipped,
    // so the view stays inside the demo area instead of taking over the browser window.
    function startView() {
        var proto = Element.prototype;
        var requestFullscreen = proto.requestFullscreen;
        var webkitRequestFullscreen = proto.webkitRequestFullscreen;
        proto.requestFullscreen = function () { return Promise.resolve(); };
        proto.webkitRequestFullscreen = undefined;
        try {
            editor.startSlideShowFromBeginning();
        } finally {
            proto.requestFullscreen = requestFullscreen;
            proto.webkitRequestFullscreen = webkitRequestFullscreen;
        }
        var overlay = document.body.querySelector(':scope > .ej2-pptx-slideshow');
        if (overlay) {
            host.appendChild(overlay);
            window.dispatchEvent(new Event('resize'));
        }
    }
};
