import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
  }

  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400
    })
  }

  const payload = await req.json()
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400
    })
  }

  const eventType = evt.type;

  if (eventType === 'user.created' || eventType === 'user.updated') {
    const { id, email_addresses, first_name, last_name, image_url } = evt.data;
    
    if (!id || !email_addresses || email_addresses.length === 0) {
      return new Response('Error: Missing user data', { status: 400 })
    }

    try {
      await db.user.upsert({
        where: { clerkId: id },
        update: {
          email: email_addresses[0].email_address,
          firstName: first_name || "",
          lastName: last_name || "",
          imageUrl: image_url || "",
        },
        create: {
          clerkId: id,
          email: email_addresses[0].email_address,
          firstName: first_name || "",
          lastName: last_name || "",
          imageUrl: image_url || "",
        }
      });
      console.log(`User ${id} synced to database successfully.`);
    } catch (error) {
      console.error('Error saving user to DB:', error);
      return new Response('Error saving user to DB', { status: 500 })
    }
  }

  if (eventType === 'user.deleted') {
    const { id } = evt.data;
    
    if (id) {
      try {
        await db.user.delete({
          where: { clerkId: id }
        });
      } catch (error) {
        console.error('Error deleting user from DB:', error);
      }
    }
  }

  return new Response('', { status: 200 })
}
