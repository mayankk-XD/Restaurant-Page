
import path from "node:path";

export default {
    mode: "development",
    entry: "./src/script.js",
    output: {
        path: path.resolve(import.meta.dirname, "dist"),
        filename: "main.js",
        assetModuleFilename: "images/[name][ext]",
        clean: true,
    },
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
