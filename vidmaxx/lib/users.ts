import { currentUser } from '@clerk/nextjs/server'
import { createClient } from '@supabase/supabase-js'

export async function syncUser() {
    const user = await currentUser()

    if (!user) {
        return null
    }

    const email = user.emailAddresses[0]?.emailAddress
    const name = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim()

    const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { error } = await supabaseAdmin
        .from('users')
        .upsert({
            id: user.id,
            email: email,
            name: name,
            image_url: user.imageUrl,
        })

    if (error) {
        console.error('Error syncing user to Supabase:', error)
    }

    return user
}
