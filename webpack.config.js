
import HtmlWebpackPlugin from "html-webpack-plugin";
import path from "node:path";

export default {
    mode: "production",
    entry: "./src/script.js",
    output: {
        path: path.resolve(import.meta.dirname, "dist"),
        filename: "main.js",
        assetModuleFilename: "images/[name][ext]",
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html",
        }),
    ],
    module: {
        rules: [
            {
                test: /\.(png|jpg|jpeg)$/i,
                type: "asset/resource",
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
        ],
    },
    devServer: {
        static: [
            {
                directory: path.resolve(import.meta.dirname, "src"),
            },
            {
                directory: path.resolve(import.meta.dirname, "image"),
                publicPath: "/image",
            },
        ],
    },
};
