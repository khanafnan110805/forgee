import { Compass, Layers, Code2, Wrench, Rocket, LineChart, Bot, Shield, Sparkles } from "lucide-react";

interface ServiceIconProps { name: string; size?: number; className?: string; }

export function ServiceIcon({ name, size = 22, className = "" }: ServiceIconProps) {
  const props = { size, strokeWidth: 1.5, className: `text-[#d4ff00] ${className}` };
  switch (name) {
    case "compass": return <Compass {...props} />;
    case "layers": return <Layers {...props} />;
    case "code": return <Code2 {...props} />;
    case "wrench": return <Wrench {...props} />;
    case "rocket": return <Rocket {...props} />;
    case "chart": return <LineChart {...props} />;
    case "bot": return <Bot {...props} />;
    case "shield": return <Shield {...props} />;
    default: return <Sparkles {...props} />;
  }
}
