export const ScreenLoader = () => {
  return (
    <div className='flex min-h-svh w-full items-center justify-center'>
      <div className='flex flex-row gap-2'>
        <div className='w-4 h-4 rounded-full bg-accent-foreground animate-bounce'></div>
        <div className='w-4 h-4 rounded-full bg-accent-foreground animate-bounce [animation-delay:-.3s]'></div>
        <div className='w-4 h-4 rounded-full bg-accent-foreground animate-bounce [animation-delay:-.5s]'></div>
      </div>
    </div>
  );
};
