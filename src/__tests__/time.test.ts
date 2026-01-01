import { formatTime, parseTimeInput } from '@/lib/time';

describe('formatTime', () => {
  it('formats milliseconds to mm:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(1000)).toBe('0:01');
    expect(formatTime(60000)).toBe('1:00');
    expect(formatTime(61000)).toBe('1:01');
  });

  it('formats time with leading zeros for seconds', () => {
    expect(formatTime(5000)).toBe('0:05');
    expect(formatTime(125000)).toBe('2:05');
  });

  it('formats larger times correctly', () => {
    expect(formatTime(8 * 60 * 1000 + 14000)).toBe('8:14');
    expect(formatTime(7 * 60 * 1000 + 47000)).toBe('7:47');
    expect(formatTime(8 * 60 * 1000 + 33000)).toBe('8:33');
  });

  it('handles hours correctly', () => {
    expect(formatTime(60 * 60 * 1000)).toBe('60:00');
    expect(formatTime(90 * 60 * 1000 + 30000)).toBe('90:30');
  });

  it('rounds down fractional seconds', () => {
    expect(formatTime(1500)).toBe('0:01');
    expect(formatTime(1999)).toBe('0:01');
  });

  it('never shows negative time', () => {
    expect(formatTime(0)).toBe('0:00');
  });
});

describe('parseTimeInput', () => {
  it('parses mm:ss format to milliseconds', () => {
    expect(parseTimeInput('0:00')).toBe(0);
    expect(parseTimeInput('0:01')).toBe(1000);
    expect(parseTimeInput('1:00')).toBe(60000);
    expect(parseTimeInput('5:00')).toBe(5 * 60 * 1000);
  });

  it('parses time with leading zeros', () => {
    expect(parseTimeInput('05:30')).toBe(5 * 60 * 1000 + 30 * 1000);
    expect(parseTimeInput('10:05')).toBe(10 * 60 * 1000 + 5 * 1000);
  });

  it('handles invalid input gracefully', () => {
    expect(parseTimeInput('')).toBe(0);
    expect(parseTimeInput('invalid')).toBe(0);
    expect(parseTimeInput('5')).toBe(0);
  });

  it('validates seconds are less than 60', () => {
    expect(parseTimeInput('5:75')).toBe(0);
    expect(parseTimeInput('5:60')).toBe(0);
  });
});
