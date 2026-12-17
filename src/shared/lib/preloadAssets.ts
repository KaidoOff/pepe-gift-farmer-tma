export const preloadAssets = async () => {

    const images = Object.values(
        import.meta.glob('/src/assets/images/**/*.{png,jpg,jpeg,webp,svg}', { eager: true })
    )

    const animations = Object.values(
        import.meta.glob('/src/assets/animations/**/*.json', { eager: true })
    )

    const fonts = Object.values(
        import.meta.glob('/src/assets/fonts/**/*.{woff,woff2,ttf}', { eager: true })
    )

    await Promise.all([
        ...images,
        ...animations,
        ...fonts
    ])
}