import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ErrorMessage from './ErrorMessage';

describe('ErrorMessage', () => {
  it('announces the message as an alert', () => {
    render(<ErrorMessage message="Could not load recipes." />);
    expect(screen.getByRole('alert')).toHaveTextContent('Could not load recipes.');
  });

  it('calls onRetry when "Try again" is clicked', async () => {
    const onRetry = vi.fn();
    render(<ErrorMessage message="Something went wrong." onRetry={onRetry} />);

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('has no retry button when onRetry is not provided', () => {
    render(<ErrorMessage message="Recipe not found." />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});