import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { IllustrationFrame } from './IllustrationFrame';

describe('IllustrationFrame', () => {
    it('should render with image and alt text', () => {
        render(<IllustrationFrame src="/test-image.png" alt="Test illustration" />);

        const img = screen.getByAltText('Test illustration');
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', '/test-image.png');
    });

    it('should apply custom className', () => {
        const { container } = render(
            <IllustrationFrame
                src="/test-image.png"
                alt="Test"
                className="custom-class"
            />
        );

        const wrapper = container.querySelector('.custom-class');
        expect(wrapper).toBeInTheDocument();
    });

    it('should have default flex and center classes', () => {
        const { container } = render(
            <IllustrationFrame src="/test-image.png" alt="Test" />
        );

        const wrapper = container.firstChild;
        expect(wrapper).toHaveClass('flex', 'items-center', 'justify-center');
    });

    it('should apply drop-shadow-md to image', () => {
        const { container } = render(
            <IllustrationFrame src="/test-image.png" alt="Test" />
        );

        const img = container.querySelector('img');
        expect(img).toHaveClass('drop-shadow-md');
    });
});
