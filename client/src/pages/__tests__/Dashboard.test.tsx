import { describe, it, expect } from 'vitest';
import Dashboard from '../Dashboard';

describe('Dashboard Component', () => {
  it('should be a valid React component', () => {
    expect(Dashboard).toBeDefined();
    expect(typeof Dashboard).toBe('function');
  });

  it('should render without crashing', () => {
    const component = Dashboard();
    expect(component).toBeDefined();
  });

  it('should have correct component structure', () => {
    const component = Dashboard();
    expect(component).toHaveProperty('type');
    expect(component.type).toBe('div');
  });

  it('should contain space for content', () => {
    const component = Dashboard();
    expect(component.props).toBeDefined();
    expect(component.props.className).toContain('space-y-');
  });

  it('should have children elements', () => {
    const component = Dashboard();
    expect(Array.isArray(component.props.children)).toBe(true);
    expect(component.props.children.length).toBeGreaterThan(0);
  });
});
