import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  const n = tasks.length;
  const windowRef = useRef(null);
  const busy = useRef(false);
  const touchX = useRef(0);

  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [noAnim, setNoAnim] = useState(true);
  const [paused, setPaused] = useState(false);

  const slides = n === 0 ? [] : tasks.concat(tasks).concat(tasks);
  const idKey = tasks.map((t) => t.id).join('-');

  useLayoutEffect(() => {
    function measure() {
      if (windowRef.current) {
        setWidth(windowRef.current.clientWidth);
      }
    }

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [n]);

  useEffect(() => {
    setNoAnim(true);
    setIndex(n);
  }, [idKey, n]);

  useEffect(() => {
    if (!noAnim) return;

    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setNoAnim(false));
    });

    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [noAnim, index]);

  useEffect(() => {
    if (n < 2 || paused) return;

    const timer = setInterval(() => {
      setNoAnim(false);
      setIndex((i) => i + 1);
    }, 3500);

    return () => clearInterval(timer);
  }, [n, paused, idKey]);

  function move(dir) {
    if (n === 0) return;
    if (busy.current) return;

    busy.current = true;
    setNoAnim(false);
    setIndex((i) => i + dir);

    setTimeout(() => {
      busy.current = false;
    }, 560);
  }

  function handleEnd(e) {
    if (e.target !== e.currentTarget) return;
    if (e.propertyName !== 'transform') return;
    if (n === 0) return;

    let next = index;

    if (index >= n * 2) next = index - n;
    else if (index < n) next = index + n;

    if (next !== index) {
      setNoAnim(true);
      setIndex(next);
    }

    busy.current = false;
  }

  function onTouchStart(e) {
    touchX.current = e.touches[0].clientX;
  }

  function onTouchEnd(e) {
    const diff = e.changedTouches[0].clientX - touchX.current;
    if (diff > 50) move(-1);
    else if (diff < -50) move(1);
  }

  if (n === 0) {
    return (
      <div className="empty-box">
        <p>no tasks here</p>
        <p className="empty-sub">add one, or try a different filter</p>
      </div>
    );
  }

  const realIndex = ((index % n) + n) % n;

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button className="arrow left" type="button" onClick={() => move(-1)}>
        ‹
      </button>

      <div
        className="carousel-window"
        ref={windowRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="carousel-track"
          onTransitionEnd={handleEnd}
          style={{
            transform: width ? 'translate3d(-' + index * width + 'px,0,0)' : 'none',
            transition: noAnim ? 'none' : 'transform 0.5s ease',
          }}
        >
          {slides.map((task, i) => (
            <div
              className="slide"
              key={task.id + '-' + i}
              style={{ width: width ? width + 'px' : '100%' }}
            >
              <TaskItem
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            </div>
          ))}
        </div>
      </div>

      <button className="arrow right" type="button" onClick={() => move(1)}>
        ›
      </button>

      <div className="dots">
        {tasks.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className={i === realIndex ? 'dot on' : 'dot'}
            onClick={() => {
              setNoAnim(false);
              setIndex(n + i);
            }}
          />
        ))}
      </div>

      <div className="slide-count">
        {realIndex + 1} / {n}
      </div>
    </div>
  );
}

export default TaskList;
