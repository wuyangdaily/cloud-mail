import type { Email } from '@entity/email'
import type { Att } from '@entity/att'
import http from '@/axios/index'

export type PublicInboxEmail = Pick<Email,
    'emailId' | 'sendEmail' | 'name' | 'subject' | 'code' | 'text' | 'toEmail' | 'toName'
    | 'recipient' | 'type' | 'status' | 'unread' | 'createTime' | 'isDel'> & {
    content?: Email['content']
    attList?: Att[]
}

export interface PublicInboxPage {
    list: PublicInboxEmail[]
    total: number
    latestEmail: { emailId: number }
}

export function publicInboxList(address: string, emailId: number, timeSort: number, size: number) {
    return http.get<PublicInboxPage>('/public-inbox/list', {params: {address, emailId, timeSort, size}})
}

export function publicInboxLatest(address: string, emailId: number) {
    return http.get<PublicInboxEmail[]>('/public-inbox/latest', {params: {address, emailId}, noMsg: true, timeout: 35 * 1000})
}

export function publicInboxRandom() {
    return http.get<{ address: string }>('/public-inbox/random')
}

export function publicInboxDetail(address: string, emailId: number) {
    return http.get<PublicInboxEmail>('/public-inbox/detail', {params: {address, emailId}})
}
