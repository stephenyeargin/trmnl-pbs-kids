function transform(input) {
  const videos = input?.data?.mediaManagerVideoSearch || [];

  return {
    error: input?.errors?.[0]?.message,
    show_title: videos[0]?.show_title,
    items: videos.map((video) => ({
      title: video?.title,
      description: video?.description_short,
      premiered_on: video?.premiered_on,
      image_url: (video?.images || []).find((image) => image?.profile === "asset-kids-mezzanine1-16x9")?.image,
    })),
  };
}
