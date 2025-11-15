import QueryClientProvider from "./components/QueryClientProvider";

interface ProvidersProps {
	children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
	return (
		<QueryClientProvider>
			{children}
		</QueryClientProvider>
	);
}
