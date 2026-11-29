import { src, dest, watch, series, parallel } from "gulp";
import * as dartSass from "sass";
import gulpSass from "gulp-sass";
import terser from "gulp-terser";
import plumber from "gulp-plumber";

const sass = gulpSass(dartSass);

// Configuración moderna para Dart Sass silenciando advertencias de Bootstrap
const sassOptions = {
  outputStyle: "compressed",
  silenceDeprecations: ["import", "color-functions", "global-builtin", "if-function"],
  loadPaths: ["node_modules"],
  includePaths: ["node_modules"],
};

// 1. Compilar SCSS a CSS (retorna el stream para evitar race conditions)
export function compileCss() {
  return src("src/scss/app.scss", { sourcemaps: true })
    .pipe(plumber())
    .pipe(sass(sassOptions).on("error", sass.logError))
    .pipe(dest("dist/css", { sourcemaps: "." }));
}

// 2. Procesar JavaScript
export function compileJs() {
  return src("src/js/**/*.js", { allowEmpty: true })
    .pipe(plumber())
    .pipe(terser())
    .pipe(dest("dist/js"));
}

// 3. Copiar páginas HTML (soporta la raíz y subpáginas en src/pages con clean URLs)
export function copyRootHtml() {
  return src("*.html", { allowEmpty: true })
    .pipe(plumber())
    .pipe(dest("dist"));
}

export function copyPagesHtml() {
  return src("src/pages/**/*.html", { base: "src/pages", allowEmpty: true })
    .pipe(plumber())
    .pipe(dest("dist"));
}

export const copyHtml = parallel(copyRootHtml, copyPagesHtml);

// 4. Copiar carpeta de imágenes a dist
export function copyImages() {
  return src("img/**/*", { allowEmpty: true, encoding: false })
    .pipe(plumber())
    .pipe(dest("dist/img"));
}

// 5. Copiar Archivos SEO y Cloudflare (robots, sitemap, _headers, _redirects)
export function copyStaticFiles() {
  return src(
    ["src/robots.txt", "src/sitemap.xml", "src/_headers", "src/_redirects"],
    { allowEmpty: true }
  ).pipe(dest("dist"));
}

// 6. Watcher de desarrollo con rutas correctas
export function watchFiles() {
  watch("src/scss/**/*.scss", compileCss);
  watch("src/js/**/*.js", compileJs);
  watch("*.html", copyRootHtml);
  watch("src/pages/**/*.html", copyPagesHtml);
  watch("img/**/*", copyImages);
  watch(["src/robots.txt", "src/sitemap.xml", "src/_headers", "src/_redirects"], copyStaticFiles);
}

// Tareas exportadas
export const build = parallel(compileCss, compileJs, copyHtml, copyImages, copyStaticFiles);
export const dev = series(build, watchFiles);
export default dev;
