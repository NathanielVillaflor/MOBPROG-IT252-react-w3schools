// Checklist: Classes & Class Components (ES6 class extending React.Component)
import { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { clicks: 0 };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState((prev) => ({ clicks: prev.clicks + 1 }));
  }

  render() {
    const { label } = this.props;
    const { clicks } = this.state;
    return (
      <button type="button" className="legacy-badge" onClick={this.handleClick} title="A class component">
        {label}
        {clicks > 0 ? ` · ${clicks}` : ''}
      </button>
    );
  }
}

export default LegacyBadge;
