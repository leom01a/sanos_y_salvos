import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmDialog } from './ConfirmDialog';

const defaultProps = {
  title: 'Eliminar mascota',
  message: '¿Seguro que quieres eliminar a Firulais?',
  onConfirm: vi.fn(),
  onCancel: vi.fn(),
};

describe('ConfirmDialog', () => {
  it('renders nothing when open is false', () => {
    render(<ConfirmDialog {...defaultProps} open={false} />);
    expect(screen.queryByText(defaultProps.title)).not.toBeInTheDocument();
  });

  it('shows title and message when open', () => {
    render(<ConfirmDialog {...defaultProps} open />);
    expect(screen.getByText('Eliminar mascota')).toBeInTheDocument();
    expect(screen.getByText('¿Seguro que quieres eliminar a Firulais?')).toBeInTheDocument();
  });

  it('calls onConfirm when confirm button is clicked', async () => {
    const onConfirm = vi.fn();
    const user = userEvent.setup();
    render(<ConfirmDialog {...defaultProps} open onConfirm={onConfirm} />);

    await user.click(screen.getByText('Confirmar'));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('calls onCancel when cancel button is clicked', async () => {
    const onCancel = vi.fn();
    const user = userEvent.setup();
    render(<ConfirmDialog {...defaultProps} open onCancel={onCancel} />);

    await user.click(screen.getByText('Cancelar'));
    expect(onCancel).toHaveBeenCalledOnce();
  });

  it('disables both buttons when loading', () => {
    render(<ConfirmDialog {...defaultProps} open loading />);
    expect(screen.getByText('Cancelar')).toBeDisabled();
    expect(screen.getByText('Confirmar')).toBeDisabled();
  });

  it('uses custom confirmLabel and cancelLabel', () => {
    render(
      <ConfirmDialog
        {...defaultProps}
        open
        confirmLabel="Sí, eliminar"
        cancelLabel="No, volver"
      />,
    );
    expect(screen.getByText('Sí, eliminar')).toBeInTheDocument();
    expect(screen.getByText('No, volver')).toBeInTheDocument();
  });
});
