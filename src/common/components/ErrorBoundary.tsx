// src/common/components/ErrorBoundary.tsx
import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { Meta } from "./Meta";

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
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <Meta
        title={errorStatus ? `Error ${errorStatus}` : "Error"}
        description="An error occurred"
        noIndex={true}
      />

      <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
        <h1>{errorStatus ? `Error ${errorStatus}` : "Error"}</h1>

        <p className="text-lg break-words">{errorMessage}</p>

        <div className="text-muted-foreground space-y-2 text-left font-mono text-sm">
          <p>{">"} System encountered an unexpected condition</p>
          <p>{">"} Attempting to recover...</p>
        </div>

        <Link to="/" className={buttonVariants({ size: "lg" })}>
          Return to home
        </Link>
      </div>
    </div>
  );
};
