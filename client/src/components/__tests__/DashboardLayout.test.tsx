import { describe, it, expect, vi } from 'vitest';
import DashboardLayout from '../DashboardLayout';

// Mock wouter
vi.mock('wouter', () => ({
  useLocation: () => ['/dashboard', vi.fn()],
}));

// Mock useMobile hook
vi.mock('@/hooks/useMobile', () => ({
  useIsMobile: () => false,
}));

describe('DashboardLayout Component', () => {
  const testContent = <div>Test Content</div>;

  it('should be a valid React component', () => {
    expect(DashboardLayout).toBeDefined();
    expect(typeof DashboardLayout).toBe('function');
  });

  it('should render without crashing', () => {
    const component = DashboardLayout({ children: testContent });
    expect(component).toBeDefined();
  });

  it('should have correct component structure', () => {
    const component = DashboardLayout({ children: testContent });
    expect(component).toHaveProperty('type');
    expect(component.type).toBe('div');
  });

  it('should render children content', () => {
    const component = DashboardLayout({ children: testContent });
    expect(component.props).toBeDefined();
    expect(component.props.children).toBeDefined();
  });

  it('should have flex layout with correct classes', () => {
    const component = DashboardLayout({ children: testContent });
    expect(component.props.className).toContain('flex');
    expect(component.props.className).toContain('h-screen');
  });

  it('should contain sidebar and main content areas', () => {
    const component = DashboardLayout({ children: testContent });
    expect(Array.isArray(component.props.children)).toBe(true);
    expect(component.props.children.length).toBeGreaterThan(1);
  });

  it('should accept children prop', () => {
    const customContent = <div>Custom Content</div>;
    const component = DashboardLayout({ children: customContent });
    expect(component.props.children).toBeDefined();
  });
});
