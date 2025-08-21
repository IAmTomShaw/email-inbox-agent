// Enhanced keyword patterns with Indian context
export const KEYWORD_PATTERNS: Record<string, string[]> = {
  'promotions': [
    'sale', 'discount', 'offer', 'deal', 'coupon', 'cashback',
    'free shipping', 'limited time', 'exclusive', 'special price',
    'flat', 'upto', 'minimum', 'maximum', 'extra', 'bonus',
    'festival sale', 'diwali offer', 'holi sale', 'independence day',
    'republic day', 'karva chauth', 'dussehra', 'navratri'
  ],
  
  'work': [
    'meeting', 'deadline', 'project', 'task', 'urgent', 'action required',
    'follow up', 'review', 'approval', 'presentation', 'conference call',
    'team', 'client', 'proposal', 'budget', 'quarterly', 'annual',
    'performance', 'appraisal', 'increment', 'promotion', 'transfer'
  ],
  
  'personal': [
    'birthday', 'anniversary', 'family', 'vacation', 'holiday',
    'dinner', 'lunch', 'weekend', 'party', 'celebration',
    'wedding', 'engagement', 'baby shower', 'house warming',
    'raksha bandhan', 'karva chauth', 'valentine', 'mothers day'
  ],
  
  'finance': [
    'payment', 'invoice', 'receipt', 'statement', 'balance',
    'transaction', 'credit', 'debit', 'emi', 'loan', 'interest',
    'tax', 'gst', 'tds', 'itr', 'pan', 'aadhar', 'kyc',
    'mutual fund', 'sip', 'insurance', 'policy', 'claim'
  ],
  
  'bills': [
    'electricity bill', 'mobile bill', 'broadband bill', 'gas bill',
    'water bill', 'maintenance', 'society', 'rent', 'lease',
    'recharge', 'top up', 'renewal', 'subscription', 'due date',
    'overdue', 'late payment', 'penalty', 'disconnection'
  ],
  
  'travel': [
    'booking confirmation', 'ticket', 'itinerary', 'flight', 'train',
    'hotel', 'cab', 'taxi', 'bus', 'check-in', 'boarding pass',
    'cancellation', 'refund', 'rescheduling', 'upgrade',
    'pnr', 'seat selection', 'baggage', 'visa', 'passport'
  ],
  
  'education': [
    'admission', 'enrollment', 'course', 'class', 'lecture',
    'exam', 'result', 'grade', 'certificate', 'degree',
    'scholarship', 'fee', 'hostel', 'library', 'assignment',
    'project submission', 'internship', 'placement'
  ],
  
  'healthcare': [
    'appointment', 'doctor', 'hospital', 'clinic', 'prescription',
    'medicine', 'pharmacy', 'test report', 'diagnosis',
    'vaccination', 'health checkup', 'insurance claim',
    'medical', 'surgery', 'treatment', 'therapy'
  ],
  
  'security': [
    'otp', 'verification code', 'login attempt', 'password reset',
    'security alert', 'suspicious activity', 'account locked',
    'two factor', '2fa', 'authentication', 'verification',
    'confirm', 'activate', 'deactivate', 'unauthorized'
  ],
  
  'spam': [
    'congratulations', 'winner', 'lottery', 'prize', 'claim now',
    'urgent action', 'verify immediately', 'suspended account',
    'click here', 'download now', 'free money', 'get rich',
    'miracle', 'amazing offer', 'guaranteed', 'risk free'
  ]
};

export async function classifyByKeywords(subject: string, snippet: string): Promise<string | null> {
  const text = `${subject} ${snippet}`.toLowerCase();
  
  let bestMatch = { category: '', score: 0 };
  
  for (const category in KEYWORD_PATTERNS) {
    const keywords = KEYWORD_PATTERNS[category];
    let score = 0;
    for (let i = 0; i < keywords.length; i++) {
      const keyword = keywords[i];
      if (text.indexOf(keyword.toLowerCase()) !== -1) {
        score += keyword.split(' ').length; // Multi-word keywords get higher score
      }
    }
    
    if (score > bestMatch.score) {
      bestMatch = { category, score };
    }
  }
  
  return bestMatch.score > 0 ? bestMatch.category : null;
}
