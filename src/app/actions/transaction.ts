'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addTransaction(prevState: { error: string } | null, formData: FormData) {
    const supabase = createClient()

    const amount = parseFloat(formData.get('amount') as string)
    const type = formData.get('type') as 'income' | 'expense'
    const category = formData.get('category') as string
    const note = formData.get('note') as string
    const date = formData.get('date') as string

    if (isNaN(amount) || !type || !category || !date) {
        return { error: 'Please fill in all required fields correctly.' }
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return { error: 'User not authenticated' }
    }

    const { error } = await supabase.from('transactions').insert({
        user_id: user.id,
        amount,
        type,
        category,
        note: note || null,
        date,
    })

    if (error) {
        console.error('Error inserting transaction:', error)
        return { error: 'Failed to add transaction' }
    }

    revalidatePath('/')
    return { error: '' } // Success
}
