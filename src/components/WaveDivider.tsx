interface WaveDividerProps {
  variant?: "gentle" | "arc" | "asymmetric";
  fillColor?: string;
  flip?: boolean;
  className?: string;
  svgClassName?: string;
}

export default function WaveDivider({
  variant = "gentle",
  fillColor = "#FFFFFF",
  flip = false,
  className = "",
  svgClassName = "h-7 sm:h-10 md:h-12",
}: WaveDividerProps) {
  const paths: Record<"gentle" | "arc" | "asymmetric", string> = {
    gentle:
      "M0,24 C240,56 480,0 720,24 C960,48 1200,4 1440,28 L1440,64 L0,64 Z",
    arc:
      "M0,44 Q720,-12 1440,44 L1440,64 L0,64 Z",
    asymmetric:
      "M0,12 C320,56 640,48 960,20 C1180,2 1340,26 1440,36 L1440,64 L0,64 Z",
  };

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className={`block w-full ${svgClassName}`}
      >
        <path d={paths[variant]} fill={fillColor} />
      </svg>
    </div>
  );
}
