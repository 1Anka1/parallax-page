import { useSpring, animated } from '@react-spring/web';
import style from './Firefly.module.css';

export const Firefly = ({ x }) => {
  const [springs] = useSpring(() => ({
    from: { transform: `translate(${x}px, -650px)`, opacity: 1 },
    to: { transform: `translate(${x}px, 700px)`, opacity: 1 },
    config: { duration: 20000 },
    loop: true,
  }));
  return <animated.div style={{ ...springs }} className={style.firefly} />;
};
