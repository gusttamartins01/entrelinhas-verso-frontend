import About from '../../components/home/About';
import Artist from '../../components/home/Artist';
import Explore from '../../components/home/Explore';
import Hero from '../../components/home/Hero';
import Navbar from '../../components/layouts/Navbar';

export default function Home() {
	return (
		<div>
			<Navbar />
			<Hero />
			<Explore />
			<Artist />
			<About />
		</div>
	);
}
