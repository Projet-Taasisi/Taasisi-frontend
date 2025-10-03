import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Input from '../Input';

describe('Input', () => {
  it('renders with label', () => {
    render(<Input label="Test Label" value="" onChange={() => {}} />);
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('shows error message when error prop is provided', () => {
    render(
      <Input 
        label="Test" 
        value="" 
        onChange={() => {}} 
        error="This field is required" 
      />
    );
    expect(screen.getByRole('alert')).toHaveTextContent('This field is required');
  });

  it('shows helper text when provided', () => {
    render(
      <Input 
        label="Test" 
        value="" 
        onChange={() => {}} 
        helperText="This is helper text" 
      />
    );
    expect(screen.getByText('This is helper text')).toBeInTheDocument();
  });

  it('shows required indicator when required', () => {
    render(<Input label="Test Label" value="" onChange={() => {}} required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('has proper ARIA attributes', () => {
    render(
      <Input 
        label="Test" 
        value="" 
        onChange={() => {}} 
        error="Error message"
        aria-label="Custom label"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby');
  });

  it('calls onChange when value changes', () => {
    const handleChange = vi.fn();
    render(<Input label="Test" value="" onChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'new value' } });
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('renders with left and right icons', () => {
    const LeftIcon = () => <span data-testid="left-icon">L</span>;
    const RightIcon = () => <span data-testid="right-icon">R</span>;
    
    render(
      <Input 
        label="Test" 
        value="" 
        onChange={() => {}} 
        leftIcon={<LeftIcon />}
        rightIcon={<RightIcon />}
      />
    );
    
    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });
});
