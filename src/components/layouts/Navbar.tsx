import { Menu, Search, X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';

export default function Navbar() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const searchRef = useRef<HTMLFormElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const navigate = useNavigate();

	useEffect(() => {
		if (!searchOpen) return;

		inputRef.current?.focus();

		const handleClickOutside = (e: MouseEvent) => {
			if (!searchRef.current?.contains(e.target as Node)) {
				setSearchOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [searchOpen]);

	const handleSearch = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const q = new FormData(e.currentTarget).get('q')?.toString().trim();
		if (q) navigate(`/pesquisar?q=${encodeURIComponent(q)}`);
		setSearchOpen(false);
		setMobileMenuOpen(false);
	};

	const closeMenu = () => {
		setMobileMenuOpen(false);
	};

	const scrollToSection = (id: string) => () => {
		document.getElementById(id)?.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
		closeMenu();
	};

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
		closeMenu();
	};

	const getLinksStyle = ({ isActive }: { isActive: boolean }) =>
		isActive
			? 'text-gray-200 font-medium text-lg flex items-center hover:text-yellow-500'
			: 'text-red-600 font-medium text-lg items-center hover:text-red-600';

	return (
		<header className="fixed top-0 z-50 bg-transparent w-full shadow-lg backdrop-blur-md px-3 md:px-6 py-2 border-b-2 border-white/10">
			<div className="flex items-center justify-between h-22 py-2 w-full px-3 md:px-6">
				<NavLink
					to="/"
					onClick={scrollToTop}
					className="flex items-center justify-start transition duration-300 ease-in-out hover:scale-105 cursor-pointer"
				>
					<img
						src={logo}
						alt=""
						className="object-contain h-50 w-50 md:h-20 md:w-80"
					/>
				</NavLink>

				<div>
					<nav className="pt-5 gap-8 items-center hidden md:flex">
						<NavLink
							to="/"
							aria-label="Início"
							onClick={scrollToTop}
							className={getLinksStyle}
						>
							Início
						</NavLink>

						<NavLink
							to="/#explore"
							aria-label="Explorar"
							onClick={scrollToSection('explore')}
							className={getLinksStyle}
						>
							Explorar
						</NavLink>

						<NavLink
							to="/#artist"
							aria-label="Autores"
							onClick={scrollToSection('artist')}
							className={getLinksStyle}
						>
							Autores
						</NavLink>

						<NavLink
							to="/#about"
							aria-label="Sobre"
							onClick={scrollToSection('about')}
							className={getLinksStyle}
						>
							Sobre
						</NavLink>

						{searchOpen ? (
							<search>
								<form ref={searchRef} onSubmit={handleSearch}>
									<input
										ref={inputRef}
										type="search"
										name="q"
										aria-label="Pesquisar"
										placeholder="Pesquisar versos, autores..."
										onKeyDown={(e) =>
											e.key === 'Escape' && setSearchOpen(false)
										}
										className="bg-gray-900 outline-none border-2 border-yellow-600 text-gray-200 rounded-2xl px-4 h-10"
									/>
								</form>
							</search>
						) : (
							<button
								type="button"
								aria-label="Pesquisar"
								title="Pesquisar"
								aria-expanded={searchOpen}
								onClick={() => setSearchOpen(true)}
								className="text-gray-200 hover:text-yellow-500"
							>
								<Search size={20} />
							</button>
						)}

						<div className="flex  items-center gap-5">
							<NavLink
								to="/login"
								aria-label="Entrar"
								title="Entrar no entrelinhas"
								onClick={scrollToSection('')}
								className="flex items-center justify-center h-10 w-30 rounded-2xl border-2 border-yellow-600 text-yellow-500 font-medium hover:bg-yellow-600/10"
							>
								Entrar
							</NavLink>

							<NavLink
								to="/crate-account"
								aria-label="Criar conta"
								title="Criar conta"
								onClick={scrollToSection('')}
								className="bg-yellow-600 flex text-center font-medium text-gray-950 items-center justify-center h-10 w-30 rounded-2xl hover:bg-yellow-700"
							>
								Criar conta
							</NavLink>
						</div>
					</nav>

					<button
						type="button"
						aria-label="Abrir menu"
						aria-expanded={mobileMenuOpen}
						onClick={() => setMobileMenuOpen((prev) => !prev)}
						className="inline-flex items-center justify-center rounded-md pt-5 p-2 text-yellow-600
                        transition hover:bg-white/5  md:hidden"
					>
						{mobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
					</button>
				</div>

				{mobileMenuOpen && (
					<nav className="absolute left-0 top-full w-full border border-white/10 bg-gray-950 p-5 md:hidden">
						<div className="flex flex-col gap-5 px-3 text-base font-medium">
							<NavLink to="/" onClick={scrollToTop} className={getLinksStyle}>
								Início
							</NavLink>

							<NavLink
								to="/#explore"
								onClick={scrollToSection('explore')}
								className={getLinksStyle}
							>
								Explorar
							</NavLink>

							<NavLink
								to="/#artist"
								onClick={scrollToSection('artist')}
								className={getLinksStyle}
							>
								Autores
							</NavLink>

							<NavLink
								to="/#about"
								onClick={scrollToSection('about')}
								className={getLinksStyle}
							>
								Sobre
							</NavLink>

							<search>
								<form
									onSubmit={handleSearch}
									className="flex items-center gap-2"
								>
									<input
										type="search"
										name="q"
										aria-label="Pesquisar"
										placeholder="Pesquisar versos, autores..."
										className="flex-1 bg-gray-800 outline-none border-2 border-yellow-600 text-gray-200 rounded-2xl px-4 h-10"
									/>
									<button
										type="submit"
										aria-label="Pesquisar"
										className="text-gray-200 hover:text-yellow-500"
									>
										<Search size={20} />
									</button>
								</form>
							</search>

							<div className="flex flex-col gap-3">
								<NavLink
									to="/login"
									aria-label="Entrar"
									onClick={scrollToSection('')}
									className="flex items-center justify-center h-10 rounded-2xl border-2 border-yellow-600 text-yellow-500 font-medium hover:bg-yellow-600/10"
								>
									Entrar
								</NavLink>

								<NavLink
									to="/create-account"
									aria-label="Criar conta"
									onClick={scrollToSection('')}
									className="bg-yellow-600 flex text-center font-medium text-gray-950 items-center justify-center h-10 rounded-2xl hover:bg-yellow-700"
								>
									Criar conta
								</NavLink>
							</div>
						</div>
					</nav>
				)}
			</div>
		</header>
	);
}
