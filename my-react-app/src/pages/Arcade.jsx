import BlockDrop from '../components/BlockDrop.jsx';

const Arcade = () => (
  <section className="container section">
    <h1>Arcade</h1>
    <p className="muted">
      Block Drop: stack the falling blocks and fill a whole row to clear it. Every 10 rows, the
      level goes up and the blocks fall faster.
    </p>
    <p className="muted arcade-keys">
      Keys: ← → move · ↑ rotate · ↓ soft drop · Space hard drop · P pause
    </p>
    <BlockDrop />
  </section>
);

export default Arcade;
