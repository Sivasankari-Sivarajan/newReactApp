forwardRef

What it does: Exposes a DOM node from a child component to a parent component [through itself].

When to use: Creating reusable UI components (like custom inputs or buttons) that need focus, scrolling, or measurement from the outside.

Code Example:jsx

import { forwardRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  return <input {...props} ref={ref} />;
});


useImperativeHandle

What it does: Customizes the public instance/methods exposed when using a ref [by a ref].

When to use: When you want to restrict parent access to only specific methods (e.g., focus(), scrollIntoView()) instead of the raw DOM node.

Code Example:jsx

import { forwardRef, useImperativeHandle, useRef } from 'react';

const JuicedInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    focusAndBlur: () => {
      inputRef.current.focus();
      setTimeout(() => inputRef.current.blur(), 1000);
    }
  }));

  return <input {...props} ref={inputRef} />;
});


Layout and Render Timing

useLayoutEffect

What it does: Fires synchronously [after all DOM mutations] but [before the browser paints].

When to use: Measuring layout elements (like tooltip positions) to prevent visual flickering before the user sees the screen.

Code Example:jsx

import { useLayoutEffect, useRef, useState } from 'react';

function Tooltip() {
  const [boxWidth, setBoxWidth] = useState(0);
  const ref = useRef(null);

  useLayoutEffect(() => {
    setBoxWidth(ref.current.getBoundingClientRect().width);
  }, []); // Runs before paint to avoid flickering

  return <div ref={ref}>Tooltip Width: {boxWidth}px</div>;
}


useInsertionEffect

What it does: Fires [before React mutates the DOM] and before layout effects run.

When to use: Exclusively for CSS-in-JS library authors to inject <style> tags dynamically into the document without causing layout shifts.

Code Example:jsx

import { useInsertionEffect } from 'react';

function DynamicStyledComponent() {
  useInsertionEffect(() => {
    // Inject active styles into the DOM before layouts are read
    const style = insertBundleStyles('.custom-class { color: blue; }');
    return () => removeStyle(style);
  }, []);

  return <div className="custom-class">Styled Content</div>;
}


Concurrency and Performance Optimization

useTransition

What it does: Marks state updates as non-blocking "transitions" to keep the UI responsive.

When to use: Handling slow updates (like filtering a large list or changing tabs) while maintaining instantaneous typing or clicking feedback.

Code Example:jsx

import { useState, useTransition } from 'react';

function SearchComponent() {
  const [isPending, startTransition] = useTransition();
  const [filterText, setFilterText] = useState('');

  const handleChange = (e) => {
    // Urgent update (typing input)
    setFilterText(e.target.value); 
    
    startTransition(() => {
      // Non-urgent update (heavy filtering processing)
      applyHeavyFilter(e.target.value); 
    });
  };

  return <input type="text" onChange={handleChange} />;
}


useDeferredValue

What it does: Defers updating a value until urgent rendering tasks (like user typing) finish.

When to use: When you pass a value down from a parent component to an expensive child component that you do not want to block user input.

Code Example:jsx

import { useState, useDeferredValue } from 'react';

function FilteredList({ text }) {
  // Postpones rendering until the main thread is clear
  const deferredText = useDeferredValue(text); 
  
  return <HeavyComponent query={deferredText} />;
}
