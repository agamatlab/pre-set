// A stop belongs to the next interval. Only the final resting pose needs its own frame.
function schedule({entranceMs, durations, titles, title}, fps = 60) {
  const frames = ms => Math.max(1, Math.round(ms * fps / 1000));
  const intro = entranceMs ? frames(entranceMs) : 0;
  const moves = durations.map(frames);
  const markers = [0];
  let total = intro;
  for (const n of moves) {
    markers.push(total);
    total += n;
  }
  total++;
  function* samples() {
    for (let j = 0; j < intro; j++) yield {position: 0, entry: j / intro};
    for (const [i, n] of moves.entries())
      for (let j = 0; j < n; j++) yield {position: i + j / n, entry: 1};
    yield {position: moves.length, entry: 1};
  }
  const escape = text => text.replace(/[\r\n]+/g, ' ').replace(/[\\;=#]/g, '\\$&');
  // With no entrance the first two markers coincide. Keep the incoming chapter.
  const metadata = [';FFMETADATA1', 'title=' + escape(title)];
  markers.forEach((start, i) => {
    const end = markers[i + 1] ?? total;
    if (end > start) metadata.push('[CHAPTER]', 'TIMEBASE=1/' + fps, 'START=' + start,
      'END=' + end, 'title=' + escape(titles[i]));
  });
  return {total, samples, metadata: metadata.join('\n') + '\n'};
}
module.exports = {schedule};
