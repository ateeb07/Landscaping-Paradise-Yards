const services = [
    "lawn mowing",
    "garden design",
    "tree trimming",
    "irrigation system",
    "garden mulching",
    "hedge trimming"
];

async function getImages() {
    for (let s of services) {
        try {
            let res = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(s)}&per_page=3`);
            let data = await res.json();
            // Take the first or second to avoid premium watermarks sometimes, but unsplash premium are fine if they work.
            let url = data.results[0].urls.regular;
            console.log(s + ": " + url);
        } catch(e) {
            console.log(s + ": error");
        }
    }
}
getImages();
