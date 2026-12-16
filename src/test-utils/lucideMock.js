// Jest-only stand-in for lucide-react-native: every icon renders an empty View.
// The real package is a very large bundle and icons don't affect behaviour tests.
const React = require('react');
const { View } = require('react-native');

const MockIcon = (props) => React.createElement(View, { testID: props.testID });

module.exports = new Proxy(
  {},
  {
    get: (_target, name) => (name === '__esModule' ? true : MockIcon),
  },
);
