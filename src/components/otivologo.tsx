import { cn } from "@/lib/utils";

interface OtivoLogoProps extends React.SVGProps<SVGSVGElement> {}

export default function OtivoLogo({ className, ...props }: OtivoLogoProps) {
  return (
    <svg
      viewBox="0 0 400 60"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      {...props}
    >
      <text
        fontFamily="'Cormorant Garamond', serif"
        fontSize="60"
        fontWeight="400"
        fill="currentColor"
        x="0"
        y="50"
      >
        OTIVO
      </text>
    </svg>
  );
}