interface TrashZoneProps {
  leftPct: string;
  widthPct: string;
}

export const TrashZone = ({ leftPct, widthPct }: TrashZoneProps) => {
  return (
    <div
      className='absolute inset-y-0 overflow-hidden pointer-events-none'
      style={{ left: leftPct, width: widthPct }}
    >
      <div className='absolute inset-0 bg-red-600/20' />
      <div
        className='absolute inset-0 opacity-25'
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg,#ef4444 0,#ef4444 2px,transparent 0,transparent 50%)',
          backgroundSize: '8px 8px',
        }}
      />
      <span className='absolute inset-0 flex items-center justify-center text-[7px] text-red-400/50 font-mono tracking-widest uppercase select-none'>
        skip
      </span>
    </div>
  );
};
