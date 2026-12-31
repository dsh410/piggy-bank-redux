import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import store from '../store';
import PiggyBank from './PiggyBank';

test('clicking Add 1 adds a coin', () => {
  render(
    <Provider store={store}>
      <PiggyBank />
    </Provider>,
  );
  expect(screen.getByText('Piggy Bank: 0 coins')).toBeTruthy();
  fireEvent.click(screen.getByText('Add 1'));
  expect(screen.getByText('Piggy Bank: 1 coins')).toBeTruthy();
});
