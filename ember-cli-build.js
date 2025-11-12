'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');

module.exports = function(defaults) {
  let app = new EmberApp(defaults, {
    // Ensure proper transpilation
    babel: {
      sourceMaps: 'inline',
      plugins: []
    },
    'ember-cli-babel': {
      includePolyfill: true
    }
  });

  return app.toTree();
};

