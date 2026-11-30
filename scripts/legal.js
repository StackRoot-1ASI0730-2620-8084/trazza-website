// Shows the legal text in the language chosen with the EN | ES switch
document.addEventListener('trazza:langchange', (event) => {
    const lang = event.detail.lang;
    document.querySelectorAll('[data-content]').forEach((block) => {
        block.hidden = block.dataset.content !== lang;
    });
    const title = document.querySelector('title');
    document.title = title.getAttribute(`data-title-${lang}`);
});