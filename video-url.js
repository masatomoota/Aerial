// Apple supplies some aerials (including Peru) only in HEVC.
// Keep their missing AVC flag accurate in the catalogue and settings.
module.exports = function videoUrl(src, quality) {
    return src[quality] || src.H2651080p || src.H2641080p || src.H2654k;
};
