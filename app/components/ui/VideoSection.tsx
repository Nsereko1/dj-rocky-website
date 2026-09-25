// src/components/ui/VideoSection.tsx
export default function VideoSection() {
  const videos = [
    {
      id: "P3YjswnrbEY",
      title: "Latest Single",
    },
    {
      id: "4rZmsPXBsoE",
      title: "DJ Rocky - Bitandike ft Dokta Brain(DoorKey)",
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-8">
          Videos
        </h1>

        <div className="space-y-12">
          {videos.map((video) => (
            <div key={video.id}>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                {video.title}
              </h2>

              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="absolute top-0 left-0 w-full h-full"
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}