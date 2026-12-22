import HomePage from '../components/HomePage';
import SelectedWork from '../components/SelectedWork';

// Server component: SelectedWork renders here so project data stays on the server.
export default function Page() {
  return <HomePage work={<SelectedWork />} />;
}
