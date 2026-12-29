// Keep the original preview links and use the charcoal palette for regular visits.
{
  const requested = new URLSearchParams(location.search).get('palette');
  const root = document.documentElement;
  const previews = {
    burgundy:'#fbf4f2',teal:'#f0faf7',plum:'#f7f4fd',
    charcoal:'#101113',iris:'#f2fdff',slate:'#ffffff',lagoon:'#f0f7f7',twilight:'#2d2a4b'
  };
  const theme = Object.hasOwn(previews,requested) ? requested : 'charcoal';
  if (requested !== 'blue') {
    root.dataset.palette = theme;
    document.querySelector('meta[name="theme-color"]').content = previews[theme];
    if (['charcoal','iris','slate','lagoon','twilight'].includes(theme)) root.dataset.art = theme;
  }
  else document.querySelector('meta[name="theme-color"]').content = '#edf3ff';
  const image = document.createElement('link');
  image.rel = 'preload';
  image.as = 'image';
  image.href = (root.dataset.palette || 'landscape') + '.webp';
  document.head.append(image);
}
