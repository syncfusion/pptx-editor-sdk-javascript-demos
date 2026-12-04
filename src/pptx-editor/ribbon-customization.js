this.default = function () {

    /**
     * Ribbon customization PPTX editor sample
     */
    ej.pptxeditor.PptxEditor.Inject(  ej.pptxeditor.Toolbar,
    ej.pptxeditor.ThumbnailView,
    ej.pptxeditor.Magnification,
    ej.pptxeditor.Navigation,
    ej.pptxeditor.Print,
    ej.pptxeditor.SlideShow);

    var container = document.getElementById('container');
    var editor = new ej.pptxeditor.PptxEditor({
        id: 'editor', theme: "tailwind3",
        documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
    }, container);

    document.getElementById('showHomeTab').addEventListener('change', function (e) { if (e.target.checked) { editor.showRibbonTab(ej.pptxeditor.RibbonTabId.Home); } else { editor.hideRibbonTab(ej.pptxeditor.RibbonTabId.Home); } });
    document.getElementById('showClipboard').addEventListener('change', function (e) { if (e.target.checked) { editor.showRibbonGroup(ej.pptxeditor.RibbonGroupId.Clipboard); } else { editor.hideRibbonGroup(ej.pptxeditor.RibbonGroupId.Clipboard); } });
    document.getElementById('enableBold').addEventListener('change', function (e) { if (e.target.checked) { editor.enableRibbonItem(ej.pptxeditor.RibbonItemId.FontBold); } else { editor.disableRibbonItem(ej.pptxeditor.RibbonItemId.FontBold); } });
    document.getElementById('showSlideShowTab').addEventListener('change', function (e) { if (e.target.checked) { editor.showRibbonTab(ej.pptxeditor.RibbonTabId.SlideShow); } else { editor.hideRibbonTab(ej.pptxeditor.RibbonTabId.SlideShow); } });
};