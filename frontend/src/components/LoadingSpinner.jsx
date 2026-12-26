const LoadingSpinner = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      <p className="mt-3 text-sm font-medium text-slate-500">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
