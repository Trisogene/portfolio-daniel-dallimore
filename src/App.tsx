import {
	About,
	Contact,
	Footer,
	Hero,
	Navbar,
	Projects,
	Skills,
	Stack,
} from "@/components/sections";
import { ThemeProvider } from "./components/theme-provider/theme-provider";

function App() {
	return (
		<ThemeProvider defaultTheme="dark">
			<div className="min-h-screen bg-background text-foreground antialiased">
				<Navbar />
				<main>
					<Hero />
					<About />
					<Skills />
					<Stack />
					<Projects />
					<Contact />
				</main>
				<Footer />
			</div>
		</ThemeProvider>
	);
}

export default App;
