import type { NextConfig } from 'next';
import withRspack from 'next-rspack';

const nextConfig: NextConfig = {
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
	output: 'export',
	typescript: {
		ignoreBuildErrors: true,
	},
};

export default withRspack(nextConfig);
