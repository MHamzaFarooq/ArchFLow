import { Button } from "../ui/button";

function Hero() {
  return (
    <div className="w-full h-full flex text-center justify-center items-center gap-6 py-12">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-5xl font-bold text-left">
            Your System Architecture, Finally Visible
          </h1>
          <p className="text-lg text-left">
            ArchFlow lets you design and visualize complex system architectures
            as living, animated diagrams built on React Flow, inspired by the
            tools engineers actually love.
          </p>
        </div>
        <div className="flex gap-2 flex-start">
          <Button variant="default" size="lg">
            Start Building Free
          </Button>
          <Button variant="outline" size="lg">
            View Examples
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
