import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";

interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description: string;
  type?: "default" | "warning" | "danger";
}

export function Callout({
  title,
  description,
  type = "default",
  className,
  ...props
}: CalloutProps) {
  return (
    <Alert
      className={cn(
        {
          "border-yellow-400 text-yellow-800 bg-yellow-50": type === "warning",
          "border-red-400 text-red-800 bg-red-50": type === "danger",
        },
        className
      )}
      {...props}
    >
      {type === "warning" && <ExclamationTriangleIcon className="h-4 w-4" />}
      <div className="ml-4">
        {title && <AlertTitle>{title}</AlertTitle>}
        <AlertDescription>{description}</AlertDescription>
      </div>
    </Alert>
  );
}
