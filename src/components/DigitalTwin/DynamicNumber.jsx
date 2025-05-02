/**
 * @description 动态数字
 */
import anime from 'animejs';
import { forwardRef, useEffect, useRef } from 'react';

const Number = (props, ref) => {
  const dynamic = useRef(null);

  useEffect(() => {
    anime({
      targets: dynamic.current,
      innerHTML: [0, props.number],
      easing: 'easeInOutExpo',
      update: function (anim) {
        dynamic.current.innerHTML = parseFloat(
          anim.animations[0].currentValue,
        ).toFixed(2);
      },
    });
  }, [props.number]);

  return (
    <span ref={dynamic} className={props.className}>
      {' '}
      {/* 使用 className 传递样式 */}
    </span>
  );
};

export default forwardRef(Number);
