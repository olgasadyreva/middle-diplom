const path = require('path')
const CopyWebpackPlugin = require('copy-webpack-plugin')

module.exports = {
	mode: 'development',
	entry: './src/js/index.js',
	output: {
		filename: 'js/index.js',
		path: path.resolve(__dirname, 'dist'),
		clean: true,
	},
	mode: 'development',
	devtool: 'source-map',
	devServer: {
		static: [
			{
				directory: path.join(__dirname, 'dist'),
			},
		],
		port: 3000,
		open: true,
		hot: true,
		liveReload: true,
	},
	plugins: [
		new CopyWebpackPlugin({
			patterns: [
				{ from: 'src/index.html', to: 'index.html' },
				{ from: 'src/balkony.html', to: 'balkony.html' },
				{ from: 'src/kuhni.html', to: 'kuhni.html' },
				{ 
          from: 'src/css',
          to: 'css'
        },
				{ from: 'src/images', to: 'images' },
				{ from: 'src/assets/fonts', to: 'fonts' },
				{ from: 'src/robots.txt', to: 'robots.txt' },
				{ from: 'src/images/favicon.ico', to: 'favicon.ico' },
			],
		}),
	],
	module: {
		rules: [
			{
				test: /\.css$/i,
				use: ['style-loader', 'css-loader'],
			},
			{
				test: /\.(png|jpe?g|gif|svg|ico|webp)$/i,
				type: 'asset/resource',
				generator: {
					// Сохраняем структуру папок
					filename: 'assets/images/[path][name][ext]',
				},
			},
			{
				test: /\.(woff|woff2|eot|ttf|otf)$/i,
				type: 'asset/resource',
				generator: {
					filename: 'assets/fonts/[name][ext]',
				},
			},
			{
				test: /\.html$/i,
				loader: 'html-loader',
			},
			{
				test: /\.js$/,
				exclude: /node_modules/,
				use: {
					loader: 'babel-loader',
					options: {
						presets: ['@babel/preset-env'],
					},
				},
			},
		],
	},
}
