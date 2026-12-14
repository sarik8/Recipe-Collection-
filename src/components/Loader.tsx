interface LoaderProps {
  message?: string;
}

function Loader({ message = 'Loading...' }: LoaderProps) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export default Loader;