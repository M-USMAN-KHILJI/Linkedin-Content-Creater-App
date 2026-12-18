const React = require('react');

// The real package is a large tree of ESM icon modules that is slow to
// transform in Jest and irrelevant to behavior under test; every icon is
// just a named no-op component here.
const handler = {
  get: (_target, name) => {
    const Icon = props => React.createElement('Icon', { ...props, name });
    Icon.displayName = String(name);
    return Icon;
  },
};

module.exports = new Proxy({}, handler);
