import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ImageUpload } from './ImageUpload';

vi.mock('@/lib/supabase/uploadImage', () => ({
  validateImageFile: vi.fn(() => null),
  uploadPetImage: vi.fn(() => Promise.resolve('https://cdn.example.com/pet.jpg')),
  uploadVetImage: vi.fn(() => Promise.resolve('https://cdn.example.com/vet.jpg')),
}));

beforeAll(() => {
  URL.createObjectURL = vi.fn(() => 'blob:mock-url');
  URL.revokeObjectURL = vi.fn();
});

describe('ImageUpload', () => {
  it('renders upload area when no value is provided', () => {
    render(<ImageUpload bucket="pets" ownerId="user1" onChange={vi.fn()} />);
    expect(screen.getByText('Haz clic o arrastra una imagen')).toBeInTheDocument();
    expect(screen.getByText('Seleccionar')).toBeInTheDocument();
  });

  it('shows the image preview when a value URL is given', () => {
    render(
      <ImageUpload
        bucket="pets"
        ownerId="user1"
        value="https://cdn.example.com/existing.jpg"
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByAltText('Vista previa')).toBeInTheDocument();
  });

  it('calls onChange with the public URL after a successful upload', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<ImageUpload bucket="pets" ownerId="user1" onChange={onChange} />);

    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['img-data'], 'photo.jpg', { type: 'image/jpeg' });
    await user.upload(input, file);

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith('https://cdn.example.com/pet.jpg');
    });
  });

  it('shows validation error when validateImageFile returns a message', async () => {
    const { validateImageFile } = await import('@/lib/supabase/uploadImage');
    vi.mocked(validateImageFile).mockReturnValueOnce('El archivo es demasiado grande');
    const onError = vi.fn();
    const user = userEvent.setup();
    render(<ImageUpload bucket="pets" ownerId="user1" onChange={vi.fn()} onError={onError} />);

    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['big'], 'big.jpg', { type: 'image/jpeg' });
    await user.upload(input, file);

    expect(await screen.findByText('El archivo es demasiado grande')).toBeInTheDocument();
    expect(onError).toHaveBeenCalledWith(new Error('El archivo es demasiado grande'));
  });

  it('shows remove button when preview is visible and not uploading', () => {
    render(
      <ImageUpload
        bucket="vets"
        ownerId="user1"
        value="https://cdn.example.com/vet.jpg"
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByLabelText('Eliminar imagen')).toBeInTheDocument();
  });

  it('clears the preview when remove button is clicked', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(
      <ImageUpload
        bucket="pets"
        ownerId="user1"
        value="https://cdn.example.com/img.jpg"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByLabelText('Eliminar imagen'));
    expect(onChange).toHaveBeenCalledWith('');
    expect(screen.queryByAltText('Vista previa')).not.toBeInTheDocument();
  });
});
