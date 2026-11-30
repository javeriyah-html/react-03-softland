/**
 * Placeholder link (store buttons, social icons, legal pages).
 * Clicking shows the demo toast instead of navigating.
 * Replace with a normal <a href="..."> when you have real URLs.
 */
export default function DemoLink({ children, ...props }) {
  const handleClick = (e) => {
    e.preventDefault();
    window.dispatchEvent(new Event('softland:demo'));
  };

  return (
    <a href="#" onClick={handleClick} {...props}>
      {children}
    </a>
  );
}