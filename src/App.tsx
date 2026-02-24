import { VideoPlayer } from './components/video-player/VideoPlayer';

export const App = () => {
  return (
    <div
      className='min-h-screen w-full bg-[#07070d] flex flex-col items-center justify-center p-4 sm:p-8 gap-6'
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% -10%, #1a1f0a 0%, transparent 70%)',
      }}
    >
      <header className='text-center select-none'>
        <h1
          className='text-2xl sm:text-3xl font-black tracking-tighter text-[#c8f135] uppercase'
          style={{ fontFamily: "'Syne', sans-serif", letterSpacing: '-0.03em' }}
        >
          Reproductor por etiquetas
        </h1>
      </header>

      <main className='w-full'>
        <VideoPlayer />
      </main>
    </div>
  );
};
