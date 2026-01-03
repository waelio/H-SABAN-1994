import Datastore from '@seald-io/nedb'
import { join } from 'node:path'

const dataDir = join(process.cwd(), 'server', 'data')

export const usersDb = new Datastore({
  filename: join(dataDir, 'users.db'),
  autoload: true,
})

export const inventoryDb = new Datastore({
  filename: join(dataDir, 'inventory.db'),
  autoload: true,
})

export function ensureIndex(db: Datastore, options: Parameters<Datastore['ensureIndex']>[0]) {
  return new Promise<void>((resolve, reject) => {
    db.ensureIndex(options, (err) => {
      if (err)
        reject(err)
      else
        resolve()
    })
  })
}

export function findOne<T>(db: Datastore<T>, query: any) {
  return new Promise<T | null>((resolve, reject) => {
    db.findOne(query, (err, doc) => {
      if (err)
        reject(err)
      else
        resolve(doc || null)
    })
  })
}

export function findMany<T>(db: Datastore<T>, query: any) {
  return new Promise<T[]>((resolve, reject) => {
    db.find(query, (err: Error | null, docs: T[]) => {
      if (err)
        reject(err)
      else
        resolve(docs || [])
    })
  })
}

export function countDocs<T>(db: Datastore<T>, query: any) {
  return new Promise<number>((resolve, reject) => {
    db.count(query, (err, n) => {
      if (err)
        reject(err)
      else
        resolve(n)
    })
  })
}

export function insertDoc<T>(db: Datastore<T>, doc: T) {
  return new Promise<T>((resolve, reject) => {
    db.insert(doc, (err, newDoc) => {
      if (err)
        reject(err)
      else
        resolve(newDoc)
    })
  })
}

export function updateDoc<T>(db: Datastore<T>, query: any, update: any) {
  return new Promise<number>((resolve, reject) => {
    db.update(query, update, {}, (err, n) => {
      if (err)
        reject(err)
      else
        resolve(n)
    })
  })
}

// ensure unique email index
ensureIndex(usersDb, { fieldName: 'email', unique: true }).catch(() => {})
