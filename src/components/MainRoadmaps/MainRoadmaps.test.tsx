import { render } from '@testing-library/react';
import MainRoadmaps from '.';
import { BrowserRouter as Router } from 'react-router-dom';
import { isPersonalizedCourse } from '../../lessons/personalized';
import { mainRoadmapsData } from './mainRoadmapsData';

describe('<MainRoadmaps />', () => {
  it('mostra as trilhas gerais e reserva a trilha 26.2 para Personalizado', () => {
    const { getByRole, queryByRole } = render(
      <Router>
        <MainRoadmaps />
      </Router>,
    );
    mainRoadmapsData.forEach((roadmap) => {
      const selector = { name: roadmap.title, exact: true };
      if (isPersonalizedCourse(roadmap.id)) {
        expect(queryByRole('heading', selector)).not.toBeInTheDocument();
      } else {
        expect(getByRole('heading', selector)).toBeInTheDocument();
      }
    });
  });
});
