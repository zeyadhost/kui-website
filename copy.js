if (navigator.clipboard?.writeText) {
  function enableCopy(block, source, label) {
    const button = block.querySelector('button');
    const status = block.querySelector('[role="status"]');
    button.setAttribute('aria-label', label);
    button.hidden = false;
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.href ?? source.textContent);
        status.textContent = 'Copied';
      } catch {
        if (source.href) {
          source.focus();
          status.textContent = 'Use the link menu to copy its address';
        } else {
          window.getSelection().selectAllChildren(source);
          status.textContent = 'Select and copy manually';
        }
      }
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 2400);
    });
  }

  const manifest = document.querySelector('.manifest');
  if (manifest) enableCopy(manifest, manifest.querySelector('a'), 'Copy link to SHA256SUMS');

  const labels = ['Copy checksum command', 'Copy QEMU command', 'Copy Terminal command'];
  document.querySelectorAll('pre').forEach((block, index) => {
    block.append(document.querySelector('#copy').content.cloneNode(true));
    enableCopy(block, block.querySelector('code'), labels[index]);
  });
}
