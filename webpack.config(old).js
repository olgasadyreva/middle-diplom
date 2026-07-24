const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
	mode: 'development',
	context: path.resolve(__dirname, 'src'),
	entry: './index.js',
	output: {
		filename: 'main.[contenthash].js',
		path: path.resolve(__dirname, 'dist'),
		clean: true,
		assetModuleFilename: 'assets/[name].[hash][ext]',
	},

	mode: 'development',
  devtool: 'source-map',

	devServer: {
		static: {
			directory: path.join(__dirname, 'dist'),
			watch: true,
		},
		port: 3000,
		open: true,
		hot: true,
	},

	plugins: [
		// new HtmlWebpackPlugin({
		// 	template: './index.html',
		// }),
		new CopyWebpackPlugin({
      patterns: [
        { 
          from: 'css',  // папка с твоими стилями
          to: 'css'          // куда скопировать в dist
        },
				{ from: 'images', to: 'images' },
				// { 
        //   from: 'pages', to: 'pages' 
        // },
				{ 
          from: 'index.html', to: 'index.html' 
        },
				{ 
          from: 'fonts', to: 'fonts' 
        }
        // Если файл лежит в корне, можно так:
        // { from: 'style.css', to: 'style.css' }
      ]
    })
	],

	module: {
		rules: [
			{
				test: /\.html$/i,
				loader: 'html-loader',
				options: {
					sources: {
						list: [
							{ tag: 'img', attribute: 'src', type: 'src' },
							{ tag: 'img', attribute: 'srcset', type: 'srcset' },
							{ tag: 'link', attribute: 'href', type: 'src' },
						],
					},
				},
			},
			{
				test: /\.css$/i,
				use: ['style-loader', 'css-loader'],
			},
			{
				test: /\.(png|svg|jpg|jpeg|gif|woff|woff2|eot|ttf|otf)$/i,
				type: 'asset/resource',
			},
		],
	},
}
