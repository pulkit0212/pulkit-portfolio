/**
 * Dark is the default theme (PORTFOLIO_PLAN visual refresh).
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem('theme');var next=t==='light'||t==='dark'?t:'dark';var r=document.documentElement;if(next==='dark')r.classList.add('dark');else r.classList.remove('dark');r.style.colorScheme=next;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: code }}
      suppressHydrationWarning
    />
  );
}
