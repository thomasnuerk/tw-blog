/** Hosts whose images may be resized by Vercel (see `image.domains` in astro.config.mjs). */
const OPTIMIZED_HOSTS = ["r2os.nuerk.me"];

/** Must be a subset of the sizes Vercel accepts, other widths are answered with a 400. */
const WIDTHS = [640, 1080, 1920];

const vercelUrl = (src: string, width: number) =>
    `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

/**
 * Image attributes for gallery previews.
 *
 * The originals are 12 megapixel photos, which take ~49 MB of memory each once
 * decoded. A page full of them gets killed by iOS Safari, so previews must
 * never use the original file. The lightbox still links to it.
 */
export function previewImageProps(src: string, sizes: string) {
    const optimizable =
        import.meta.env.PROD && OPTIMIZED_HOSTS.some((host) => src.startsWith(`https://${host}/`));

    return {
        // `loading` and `srcSet` have to come before `src`: Safari starts
        // fetching as soon as `src` is set.
        loading: "lazy" as const,
        decoding: "async" as const,
        "data-skeleton": "",
        ...(optimizable && {
            sizes,
            srcSet: WIDTHS.map((width) => `${vercelUrl(src, width)} ${width}w`).join(", "),
        }),
        src: optimizable ? vercelUrl(src, 1080) : src,
    };
}
