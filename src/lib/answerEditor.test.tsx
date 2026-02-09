import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import AnswerEditor from '../components/AnswerEditor';

describe('AnswerEditor', () => {
  it('enforces 5000 hard limit', async () => {
    const user = userEvent.setup();
    let value = '';
    const handleChange = (next: string) => {
      value = next;
    };

    render(<AnswerEditor value={value} onChange={handleChange} />);
    const textarea = screen.getByPlaceholderText('Skriv svaret ditt her...');

    const longText = 'a'.repeat(6000);
    await user.type(textarea, longText);

    expect(value.length).toBe(5000);
  });
});
