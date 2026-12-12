if (navigator.clipboard?.writeText) {
  const labels = ['Copy checksum command', 'Copy QEMU command', 'Copy Terminal command'];
  document.querySelectorAll('pre').forEach((block, index) => {
    const code = block.querySelector('code');
    block.append(document.querySelector('#copy').content.cloneNode(true));
    const button = block.querySelector('button');
    const status = block.querySelector('[role="status"]');
    button.setAttribute('aria-label', labels[index]);
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = 'Copied';
      } catch {
        const selection = window.getSelection();
        selection.selectAllChildren(code);
        status.textContent = 'Select and copy manually';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 2400);
    });
  });
}
