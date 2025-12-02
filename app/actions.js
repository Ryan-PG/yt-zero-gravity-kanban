'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getTasks() {
  return await prisma.task.findMany()
}

export async function addTask(text, isUrgent) {
  await prisma.task.create({
    data: {
      text,
      isUrgent,
      status: 'active',
    },
  })
  revalidatePath('/')
}

export async function updateTaskStatus(id, status) {
  await prisma.task.update({
    where: { id },
    data: { status },
  })
  revalidatePath('/')
}

export async function deleteTask(id) {
  await prisma.task.delete({
    where: { id },
    data: { status: 'done' } // Wait, delete is delete. But logic says "Done" tasks float up.
    // If I delete, it's gone. "Done" status is what makes it float.
    // So delete is permanent removal.
  })
  // Actually, the prompt says:
  // "Completion: Double-clicking a task marks it as 'Done.' ... float upward"
  // "Delete Icon: Permanently deletes the task from Firestore."
  // So updateTaskStatus handles completion. deleteTask handles removal.
  await prisma.task.delete({
    where: { id },
  })
  revalidatePath('/')
}

export async function deleteAllDone() {
  await prisma.task.deleteMany({
    where: { status: 'done' },
  })
  revalidatePath('/')
}
