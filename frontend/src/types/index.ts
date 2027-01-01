export interface Hospital {
  id: string
  name: string
  address: string
  city: string
  state: string
  latitude: number
  longitude: number
  verified: boolean
}

export interface BedAvailability {
  hospitalId: string
  general: number
  icu: number
  oxygen: number
  emergency: number
  lastUpdated: string
}