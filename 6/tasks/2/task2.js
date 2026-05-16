(function initTask2Protection() {
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';

    document.addEventListener('copy', function onCopy(event) {
        event.preventDefault();
    });

    document.addEventListener('cut', function onCut(event) {
        event.preventDefault();
    });

    document.addEventListener('contextmenu', function onContextMenu(event) {
        event.preventDefault();
    });

    document.addEventListener('selectstart', function onSelectStart(event) {
        event.preventDefault();
    });

    document.addEventListener('keydown', function onKeyDown(event) {
        var key = event.key.toLowerCase();
        if ((event.ctrlKey || event.metaKey) && (key === 'c' || key === 'x' || key === 'a')) {
            event.preventDefault();
        }
    });
})();