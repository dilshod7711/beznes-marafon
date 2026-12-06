import { useEffect, useRef, useState } from 'react';

// Ekranga chiqqanda "seen" klassini qo'shadi (asl saytdagi .rv animatsiyasi)
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen) return;
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width && r.top < innerHeight * 0.88) setSeen(true);
    };
    check();
    const types = ['scroll', 'resize', 'load'];
    types.forEach((t) => addEventListener(t, check, { passive: true }));
    return () => types.forEach((t) => removeEventListener(t, check));
  }, [seen]);

  const cls = ['rv', className, seen && 'seen'].filter(Boolean).join(' ');
  return <Tag ref={ref} className={cls} {...rest}>{children}</Tag>;
}
