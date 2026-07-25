import { prisma } from '@/app/lib/prisma'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import TicketSelector from './TicketSelector'

// ✅ ADD THIS: Generate metadata for social media sharing
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await prisma.event.findUnique({
    where: { id },
  })

  if (!event) return {}

  const title = `${event.title} | DJ Rocky`
  const description = event.description || `Join us for ${event.title} at ${event.venue}. Book your tickets now!`
  const imageUrl = event.image 
    ? `https://www.djrockyworld.com${event.image}` 
    : 'https://www.djrockyworld.com/og-image.jpg' // Create a default OG image

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `Flyer for ${event.title}`,
        },
      ],
      locale: 'en_US',
      type: 'website',
      siteName: 'DJ Rocky',
      url: `https://www.djrockyworld.com/events/${id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default async function EventDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await prisma.event.findUnique({
    where: { id },
    include: { tickets: { where: { status: 'AVAILABLE' } } },
  })
  if (!event) notFound()

  return (
    <div className="container mx-auto p-4 pt-20 max-w-6xl">
      {/* Event info (server‑rendered) */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{event.title}</h1>
        <div className="text-gray-600 dark:text-gray-400 mt-2">
          <p>
            {new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })} ·{' '}
            {new Date(event.date).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </p>
          <p>{event.venue}</p>
        </div>
        {event.description && <p className="mt-4 text-gray-700 dark:text-gray-300">{event.description}</p>}
      </div>

      {/* Interactive part (client) */}
      <TicketSelector eventId={event.id} />

      {/* Flyer - Below the ticket selector */}
      {event.image && (
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden p-4">
          <h3 className="text-xl font-bold mb-4 text-center">Event Flyer</h3>
          <div className="relative w-full flex justify-center">
            <Image
              src={event.image}
              alt={`${event.title} flyer - full view`}
              width={600}
              height={900}
              className="object-contain w-auto h-auto max-h-[800px]"
              priority
            />
          </div>
        </div>
      )}

      {/* Back button */}
      <div className="mt-6">
        <a href="/events" className="text-blue-600 hover:underline">
          ← Back to Events
        </a>
      </div>
    </div>
  )
}