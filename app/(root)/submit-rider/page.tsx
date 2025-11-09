import { Button } from '@/components/ui/button'
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from '@/components/ui/collapsible'
import Image from 'next/image'
import React from 'react'

function Page() {
	return (
		<div className='w-full h-full'>
			{/* Header section */}
			<div className='relative w-full h-screen'>
				<Image
					src={'/images/submit-rider.jpg'}
					alt='background image'
					layout='fill'
					objectFit='cover'
					className='w-full h-full'
				/>
				<div className='absolute inset-0 bg-[#27272785] flex flex-col items-center justify-center text-center'>
					<h6 className='text-5xl font-semibold text-white mb-2'>
						Become a Fooyes Rider
					</h6>
					<h4 className='text-xl font-bold text-white mb-6'>
						Flexible work, competitive fees
					</h4>
					<Button
						type='submit'
						className='bg-gradient-to-r from-orange-500 to-red-600 text-white px-10 py-2 rounded-md'
					>
						Apply Now
					</Button>
				</div>
				{/* Waves section */}
				<div className='absolute bottom-0 w-full'>
					<svg
						className='waves'
						xmlns='http://www.w3.org/2000/svg'
						xmlnsXlink='http://www.w3.org/1999/xlink'
						viewBox='0 24 150 28'
						preserveAspectRatio='none'
						shapeRendering='auto'
					>
						<defs>
							<path
								id='gentle-wave'
								d='M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z'
							/>
						</defs>
						<g className='parallax'>
							<use
								xlinkHref='#gentle-wave'
								x='48'
								y='0'
								fill='rgba(255, 255, 255, 0.433)'
							/>
							<use
								xlinkHref='#gentle-wave'
								x='48'
								y='3'
								fill='rgba(255, 255, 255, 0.533)'
							/>
							<use
								xlinkHref='#gentle-wave'
								x='48'
								y='5'
								fill='rgba(255, 255, 255, 0.233)'
							/>
							<use xlinkHref='#gentle-wave' x='48' y='7' fill='#ffffff' />
						</g>
					</svg>
				</div>
			</div>

			{/* Why work with us section */}
			<div className='bg-gray-100 py-12 text-center'>
				<h2 className='text-3xl font-bold text-gray-900 mb-2'>
					Why Work with Us
				</h2>
				<h6 className='text-lg text-gray-700 mb-8'>
					Cum doctus civibus efficiantur in imperdiet deterruisset.
				</h6>
				<div className='flex flex-wrap items-center justify-center gap-8'>
					{/* Card 1 */}
					<div className='bg-white shadow-lg rounded-md p-8 flex flex-col items-center text-center w-[350px]'>
						<Image
							src={'/images/icon_submit_1.svg'}
							alt='Help Center'
							width={100}
							height={100}
						/>
						<h1 className='text-2xl font-semibold mt-4 mb-2'>Help Center</h1>
						<p className='text-gray-600'>
							What you earn per order depends on your experience and ratings.
						</p>
					</div>
					{/* Card 2 */}
					<div className='bg-white shadow-lg rounded-md p-8 flex flex-col items-center text-center w-[350px]'>
						<Image
							src={'/images/icon_submit_2.svg'}
							alt='Flexible work'
							width={100}
							height={100}
						/>
						<h1 className='text-2xl font-semibold mt-4 mb-2'>
							Choose when to work
						</h1>
						<p className='text-gray-600'>
							You’ll be self-employed and free to work to your own availability.
						</p>
					</div>
					{/* Card 3 */}
					<div className='bg-white shadow-lg rounded-md p-8 flex flex-col items-center text-center w-[350px]'>
						<Image
							src={'/images/icon_submit_3.svg'}
							alt='Requirements'
							width={100}
							height={100}
						/>
						<h1 className='text-2xl font-semibold mt-4 mb-2'>
							You will only need
						</h1>
						<p className='text-gray-600'>
							Your vehicle (motorcycle, bike or car), an iPhone or Android
							device.
						</p>
					</div>
				</div>
			</div>

			{/* FAQ section */}
			<div className='bg-gray-100 py-12'>
				<div className='max-w-xl mx-auto text-center'>
					<h2 className='text-2xl font-bold mb-4'>Frequent Questions</h2>
					<p className='text-gray-600 mb-6'>
						Here you'll be able to find answers to your questions.
					</p>
					<Collapsible>
						{/* FAQ Item 1 */}
						<div className='w-full border border-gray-200 rounded-md shadow-sm mb-2'>
							<CollapsibleTrigger className='w-full flex justify-between items-center px-4 py-3 bg-white hover:bg-gray-50 cursor-pointer'>
								<span className='font-medium text-gray-800'>Introduction</span>
								<span className='text-red-500 text-lg font-bold'>+</span>
							</CollapsibleTrigger>
							<CollapsibleContent className='p-4 bg-gray-50 text-gray-700'>
								Here is the detailed introduction to the topic.
							</CollapsibleContent>
						</div>
						{/* FAQ Item 2 */}
						<div className='w-full border border-gray-200 rounded-md shadow-sm mb-2'>
							<CollapsibleTrigger className='w-full flex justify-between items-center px-4 py-3 bg-white hover:bg-gray-50 cursor-pointer'>
								<span className='font-medium text-gray-800'>
									Generative Modeling Review
								</span>
								<span className='text-red-500 text-lg font-bold'>+</span>
							</CollapsibleTrigger>
							<CollapsibleContent className='p-4 bg-gray-50 text-gray-700'>
								A review on generative modeling techniques and their
								applications.
							</CollapsibleContent>
						</div>
						{/* FAQ Item 3 */}
						<div className='w-full border border-gray-200 rounded-md shadow-sm mb-2'>
							<CollapsibleTrigger className='w-full flex justify-between items-center px-4 py-3 bg-white hover:bg-gray-50 cursor-pointer'>
								<span className='font-medium text-gray-800'>
									Variational Autoencoders
								</span>
								<span className='text-red-500 text-lg font-bold'>+</span>
							</CollapsibleTrigger>
							<CollapsibleContent className='p-4 bg-gray-50 text-gray-700'>
								Detailed explanation and examples of variational autoencoders.
							</CollapsibleContent>
						</div>
					</Collapsible>
				</div>
			</div>
		</div>
	)
}

export default Page
