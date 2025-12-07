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

function App() {
	return (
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
	);
}

export default App;
