// src/common/components/ErrorBoundary.tsx
import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";
import { cn } from "@/common/shadcn/lib/utils";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { Arrow } from "./Arrow";
import { Meta } from "./Meta";
import { Panel } from "./Panel";

export const ErrorBoundary: React.FC = () => {
  const error = useRouteError();

  let errorMessage: string;
  let errorStatus: number | undefined;

  if (isRouteErrorResponse(error)) {
    errorStatus = error.status;
    errorMessage =
      (error.statusText || error.data?.message) ?? "An error occurred";
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else {
    errorMessage = "An unexpected error occurred";
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center gap-8 p-4">
      <Meta
        title={errorStatus ? `Error ${errorStatus}` : "Error"}
        description="An error occurred"
        noIndex={true}
      />

      <h1 className="headline">
        {errorStatus ? `Error ${errorStatus}` : "Error"}
      </h1>

      <Panel title={<span className="break-words">{errorMessage}</span>}>
        <div className="text-muted-foreground space-y-2 font-mono text-sm">
          <p>{">"} System encountered an unexpected condition</p>
          <p>{">"} Attempting to recover...</p>
        </div>

        <Link to="/" className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
          Return to home
          <Arrow />
        </Link>
      </Panel>
    </div>
  );
};
