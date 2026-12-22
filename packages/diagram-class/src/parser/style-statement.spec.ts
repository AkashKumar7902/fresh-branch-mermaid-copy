import { describe, expect, it } from 'vitest';
import { parseClass } from '../testing.ts';

/** The styles of class `C1` after parsing `source`, with no diagnostics. */
function stylesOf(source: string): string[] {
  const r = parseClass(source);
  expect(r.diagnostics).toEqual([]);
  const c1 = r.model.classes.find((c) => c.id === 'C1');
  expect(c1).toBeDefined();
  return c1!.styles;
}

describe('given a class diagram with inline styles, ', () => {
  it('should handle style with simple CSS properties', () => {
    const str = `classDiagram
class C1
style C1 fill:#f9f`;
    expect(stylesOf(str)).toContain('fill:#f9f');
  });

  it('should handle style with dashed CSS property names', () => {
    const str = `classDiagram
class C1
style C1 font-family:Arial`;
    expect(stylesOf(str)).toContain('font-family:Arial');
  });

  it('should handle style with multiple dashed CSS properties', () => {
    const str = `classDiagram
class C1
style C1 font-family:Arial,font-size:14px,background-color:#fff`;
    const styles = stylesOf(str);
    expect(styles).toContain('font-family:Arial');
    expect(styles).toContain('font-size:14px');
    expect(styles).toContain('background-color:#fff');
  });

  it('should handle style with decimal values in CSS properties', () => {
    const str = `classDiagram
class C1
style C1 opacity:0.5`;
    expect(stylesOf(str)).toContain('opacity:0.5');
  });

  it('should handle style with !important', () => {
    const str = `classDiagram
class C1
style C1 fill:#f9f!important`;
    expect(stylesOf(str)).toContain('fill:#f9f!important');
  });

  it('should handle style with CSS functions like rgb()', () => {
    const str = `classDiagram
class C1
style C1 fill:rgb(255 0 0)`;
    expect(stylesOf(str)).toContain('fill:rgb(255 0 0)');
  });

  it('should handle style with calc()', () => {
    const str = `classDiagram
class C1
style C1 width:calc(100% - 20px)`;
    expect(stylesOf(str)).toContain('width:calc(100% - 20px)');
  });

  it('should handle a diagram that mixes dashed, decimal and function styles', () => {
    const r = parseClass(`classDiagram
  class Controller {
    +handleRequest()
  }
  class Service {
    -List~String~ items
    +process()
  }
  class Repository {
    +save()
    +find()
  }
  class Logger {
    +log(message)
  }
  class Cache {
    +get(key)
    +set(key)
  }
  class Config {
    +String env
    +load()
  }
  Controller --> Service
  Service --> Repository
  Service --> Logger
  Service --> Cache
  Cache --> Config
  style Controller fill:#f9f,font-family:Comic Sans MS,font-size:18px
  style Service fill:rgb(200 230 255),font-weight:bold
  style Repository fill:#dfd,stroke:#393,stroke-width:2px
  style Logger fill:#ffd,stroke-dasharray:5,stroke:#aa0,stroke-width:1.5px
  style Cache fill:#eef,stroke:#33a,stroke-width:3px,opacity:0.85
  style Config fill:#fee,font-style:italic,stroke:#a33,stroke-width:2px`);
    expect(r.diagnostics).toEqual([]);
    const styles = (id: string) => r.model.classes.find((c) => c.id === id)?.styles;
    expect(styles('Controller')).toEqual([
      'fill:#f9f',
      'font-family:Comic Sans MS',
      'font-size:18px',
    ]);
    expect(styles('Service')).toEqual(['fill:rgb(200 230 255)', 'font-weight:bold']);
    expect(styles('Repository')).toEqual(['fill:#dfd', 'stroke:#393', 'stroke-width:2px']);
    expect(styles('Logger')).toEqual([
      'fill:#ffd',
      'stroke-dasharray:5',
      'stroke:#aa0',
      'stroke-width:1.5px',
    ]);
    expect(styles('Cache')).toEqual([
      'fill:#eef',
      'stroke:#33a',
      'stroke-width:3px',
      'opacity:0.85',
    ]);
    expect(styles('Config')).toEqual([
      'fill:#fee',
      'font-style:italic',
      'stroke:#a33',
      'stroke-width:2px',
    ]);
  });

  it('should handle the styling example', () => {
    const r = parseClass(`classDiagram
    class Controller {
      +handleRequest()
    }
    class Service {
      -List~String~ items
      +process()
    }
    class Repository {
      +save()
      +find()
    }
    Controller --> Service
    Service --> Repository
    style Controller fill:#f9f,font-family:Arial,font-size:14px
    style Service fill:rgb(200 230 255),opacity:0.9,font-weight:bold
    style Repository fill:#dfd,stroke:#393,stroke-width:2px`);
    expect(r.diagnostics).toEqual([]);
    const styles = (id: string) => r.model.classes.find((c) => c.id === id)?.styles;
    expect(styles('Controller')).toEqual(['fill:#f9f', 'font-family:Arial', 'font-size:14px']);
    expect(styles('Service')).toEqual(['fill:rgb(200 230 255)', 'opacity:0.9', 'font-weight:bold']);
    expect(styles('Repository')).toEqual(['fill:#dfd', 'stroke:#393', 'stroke-width:2px']);
  });
});
