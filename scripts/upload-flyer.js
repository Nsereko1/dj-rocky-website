const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function uploadFlyer() {
  try {
    // 1. Read the image file as Base64
    const imagePath = path.join(__dirname, '../public/uploads/flyers/FLYER-LIN.jpg');
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    
    // 2. Find the event by title or ID
    const eventId = '6a57437c1f0799a9be0e44ec'; // Replace with your actual event ID
    
    // 3. Update the event with the image
    const updatedEvent = await prisma.event.update({
      where: { id: eventId },
      data: {
        image: `data:image/jpeg;base64,${base64Image}`, // Store as data URL
      },
    });
    
    console.log('✅ Flyer uploaded successfully!');
    console.log('Event:', updatedEvent.title);
  } catch (error) {
    console.error('❌ Error uploading flyer:', error);
  } finally {
    await prisma.$disconnect();
  }
}

uploadFlyer();