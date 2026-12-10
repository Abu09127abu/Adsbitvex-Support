export interface LiveChatSession {
  id: string
  visitor_token: string
  visitor_name: string
  visitor_email: string | null
  adsbitvex_uid: string | null
  user_type: 'advertiser' | 'publisher' | 'affiliate' | 'guest'
  visitor_ip: string | null
  visitor_country: string
  assigned_agent_id: string | null
  status: 'waiting' | 'active' | 'closed'
  unread_by_agent: number
  unread_by_visitor: number
  last_message: string | null
  last_message_at: string
  created_at: string
}

export interface ChatMessage {
  id: string
  session_id: string
  sender_type: 'visitor' | 'agent' | 'system'
  sender_id: string | null
  sender_name: string
  message: string | null
  attachment_base64: string | null
  is_read: boolean
  created_at: string
}
