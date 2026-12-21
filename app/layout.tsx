import classNames from 'classnames';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { FC, PropsWithChildren } from 'react';
import { Header } from '#/components/Sections/Header/index.tsx';
import '#/styles/globals.css';

const metadata: Metadata = {
	description: 'A collection of loaders for Node.js',
	title: 'Nodejs-Loaders',
};

const geist = Geist({
	subsets: ['latin'],
});
const geistMono = Geist_Mono({
	subsets: ['latin'],
});

const RootLayout: FC<PropsWithChildren> = ({ children }) => (
	<html lang="en">
		<body className={classNames(geist.className, geistMono.className)}>
			<Header />
			{children}
		</body>
	</html>
);

export { metadata };
export default RootLayout;
