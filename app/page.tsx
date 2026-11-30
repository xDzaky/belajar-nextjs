import DotGrid from "./components/DotGrid";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-white font-sans">
      <div className="absolute inset-0">
        {/* <DotGrid
          baseColor="#3a3446"
          activeColor="#ffffff"
          shape="circle"
          dotSize={5}
          gap={18}
          proximity={140}
          strength={1}
          bounce={0.6}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={320}
          shockStrength={5}
          swell={0.8}
          stretch={0.5}
          glow={0.5}
          fade={0}
          intro
          opacity={1}
          mouseInteraction
          clickShock
        /> */}
      </div>

      <div className="relative z-10 flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl font-bold text-black">
          Achmad Dzaki Habibullah Al Azhar
        </h1>
        <p className="mt-2 max-w-xl text-zinc-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente,
          placeat. Ex ipsum maiores deleniti est enim possimus ab aliquid iste?
        </p>
      </div>
    </div>
  );
}