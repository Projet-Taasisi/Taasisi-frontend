import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from '../Input';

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
    // The error is displayed in a <p> element, not with role="alert"
    expect(screen.getByText('This field is required')).toBeInTheDocument();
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

  it('applies required attribute when required prop is passed', () => {
    render(<Input label="Test Label" value="" onChange={() => {}} required />);
    const input = screen.getByLabelText('Test Label');
    expect(input).toBeRequired();
  });

  it('has proper ARIA attributes when error is present', () => {
    render(
      <Input 
        label="Test" 
        value="" 
        onChange={() => {}} 
        error="Error message"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby');
  });

  it('has aria-invalid false when no error', () => {
    render(
      <Input 
        label="Test" 
        value="" 
        onChange={() => {}} 
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-invalid', 'false');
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

  it('is disabled when disabled prop is true', () => {
    render(<Input label="Test" value="" onChange={() => {}} disabled />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });
});
