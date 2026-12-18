const React = require('react');
const { View } = require('react-native');

// The real package (v14.0.0-rc.1) calls InteractionManager, which React
// Native 0.89 removed from core entirely - it crashes in the app too, not
// just here (see the "pending" note left for this). Stubbed as a plain View
// so screens that render a modal are still testable.
const Modal = ({ isVisible, children }) =>
  isVisible ? React.createElement(View, null, children) : null;

module.exports = Modal;
module.exports.default = Modal;
