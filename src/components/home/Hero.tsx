import { NavLink } from 'react-router-dom';
import bgHero from '../../assets/bgHero.png';

export default function Hero() {
	return (
		<section
			className="relative w-full min-h-screen bg-cover bg-position-[right_-100px_center]  md:bg-center bg-no-repeat shadow pt-2 md:pt-0 pb-2 md:pb-5"
			style={{ backgroundImage: `url(${bgHero})` }}
		>
			<div className="pointer-events-none absolute inset-0 bg-black/30" />

			<div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-gray-950 to-transparent" />

			<div className="relative z-10 flex min-h-screen px-4 md:px-20 pt-26 flex-col items-start justify-center gap-6 bg-black/20">
				<h1 className="md:w-4xl text-gray-100 text-5xl md:text-7xl font-extrabold">
					Onde cada palavra encontra seu{' '}
					<span className="text-yellow-600">Universo.</span>
				</h1>

				<p className="mx-2 text-gray-300 text-ms md:text-xl font-semibold md:w-3xl">
					Explore poemas, descubra autores e compartilhe suas próprias palavras.
					Um espaço onde sentimentos, ideias e histórias se encontram através da
					literatura.
				</p>

				<div className="mx-2 flex flex-col md:flex-row text-center gap-4 md:gap-6">
					<NavLink
						to="/#explore"
						onClick={() => {
							window.scrollTo({
								top: 0,
								behavior: 'smooth'
							});
						}}
						className="flex items-center justify-center bg-yellow-600 h-12 w-50 md:h-16 md:w-50 text-center text-slate-900 rounded-2xl md:text-lg font-semibold hover:bg-yellow-700 transition duration-300 ease-in-out hover:scale-105"
					>
						Explorar histórias
					</NavLink>

					<NavLink
						to="/#artist"
						onClick={() => {
							window.scrollTo({
								top: 0,
								behavior: 'smooth'
							});
						}}
						className="flex items-center justify-center bg-yellow-600 h-12 w-50 md:h-16 md:w-50 text-center text-slate-900 rounded-2xl md:text-lg font-semibold hover:bg-yellow-700 transition duration-300 ease-in-out hover:scale-105"
					>
						Compartilhar escritos
					</NavLink>
				</div>

				<span className="mx-2 md:mx-3 text-yellow-600 text-sm md:text-lg font-medium">
					Para quem escreve, sente e vive através das palavras.
				</span>
			</div>
		</section>
	);
}
