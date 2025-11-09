import { navLinks } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'

function Navbar() {
	return (
		<div className='w-full h-[10vh] p-2 border-b fixed inset-0 bg-background backdrop-blur-sm z-50 flex items-center'>
			<div className='container max-w-7xl  flex items-center justify-between m-auto  w-full h-full'>
				{/* Logo */}
				<Link href={'/'}>
					<Image src='/images/logo.png' alt='Logo' width={200} height={200} />
				</Link>

				{/* Navigation Links */}
				<div className='gap-8 hidden md:flex items-center font-creteRound h-full '>
					{navLinks.map(nav => (
						<div key={nav.name} className='relative group'>
							<Link
								href={nav.route || '#'}
								className='hover:text-red-500 font-medium'
							>
								{nav.name}
							</Link>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Navbar
