import { Component } from 'react';
import PropTypes from 'prop-types';
import Title from './Title';

class SolarSystem extends Component {
  render() {
    return (
      <>
        <div data-testid="solar-system" />
        <Title headline="Planetas" />
      </>
    );
  }
}

export default SolarSystem;
