import { Component } from 'react';
import Title from './Title';

class Missions extends Component {
  render() {
    return (
      <header>
        <div data-testid="missions" />
        <Title headline="Missões" />
      </header>
    );
  }
}

export default Missions;
