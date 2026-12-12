// The story bundles grouped first. Change only the reveal schedule.
register('staggered', (root, data) => modes.get('grouped')(root, {...data, stagger: true}));
