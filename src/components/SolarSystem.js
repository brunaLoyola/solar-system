import '../App.css';
import { Component } from 'react';
import PropTypes from 'prop-types';
import Title from './Title';
import planets from '../data/planets';
import PlanetCard from './PlanetCard';

class SolarSystem extends Component {
  render() {
    return (
      <>
        <div data-testid="solar-system" />
        <Title headline="Planetas" />
        <section>
          { planets.map((planeta) => (
            <PlanetCard
              planetImage={ planeta.image }
              planetName={ planeta.name }
              key={ planeta.name }
            />
          )) }

        </section>
      </>
    );
  }
}

PlanetCard.propTypes = {
  planetName: PropTypes.string.isRequired,
  planetImage: PropTypes.string.isRequired,
};
export default SolarSystem;
