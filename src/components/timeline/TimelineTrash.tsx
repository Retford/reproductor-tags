interface TimelineTrashProps {
  left: number;
  top: number;
  height: number;
}

export const TimelineTrash = ({ left, top, height }: TimelineTrashProps) => {
  return (
    <div
      className='absolute pointer-events-none z-10'
      style={{ left: left - 4, top, width: 8, height }}
    >
      <div className='absolute left-px top-0 bottom-0 w-px bg-red-500/70' />
      <div
        className='absolute inset-0 opacity-30'
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg,#ef4444 0,#ef4444 2px,transparent 0,transparent 50%)',
          backgroundSize: '6px 6px',
        }}
      />
      <div className='absolute right-px top-0 bottom-0 w-px bg-red-500/70' />
    </div>
  );
};
