// Enhanced domain categories with Indian companies and services
export const DOMAIN_CATEGORIES: Record<string, string[]> = {
  'work': [
    'company.com', 'corp.com', 'ltd.com', 'pvt.com', 'inc.com',
    'tcs.com', 'infosys.com', 'wipro.com', 'hcl.com', 'tech.mahindra.com',
    'accenture.com', 'cognizant.com', 'capgemini.com', 'mindtree.com',
    'office365.com', 'sharepoint.com', 'teams.microsoft.com'
  ],
  
  'social': [
    'facebook.com', 'instagram.com', 'twitter.com', 'linkedin.com',
    'youtube.com', 'whatsapp.com', 'telegram.org', 'discord.com',
    'snapchat.com', 'tiktok.com', 'pinterest.com', 'reddit.com'
  ],
  
  'shopping': [
    'amazon.in', 'amazon.com', 'flipkart.com', 'myntra.com', 'ajio.com',
    'nykaa.com', 'bigbasket.com', 'grofers.com', 'zomato.com', 'swiggy.com',
    'paytmmall.com', 'snapdeal.com', 'shopclues.com', 'ebay.in',
    'meesho.com', 'udaan.com', 'jiomart.com', 'reliancedigital.in'
  ],
  
  'finance': [
    'sbi.co.in', 'hdfcbank.com', 'icicibank.com', 'axisbank.com',
    'kotak.com', 'yesbank.in', 'rbl.co.in', 'indusind.com',
    'paytm.com', 'phonepe.com', 'googlepay.com', 'razorpay.com',
    'stripe.com', 'paypal.com', 'cred.club', 'zerodha.com',
    'groww.in', 'upstox.com', 'angelbroking.com'
  ],
  
  'education': [
    'byju.com', 'unacademy.com', 'vedantu.com', 'toppr.com',
    'coursera.org', 'edx.org', 'udemy.com', 'khan.org',
    'nptel.ac.in', 'swayam.gov.in', 'iitk.ac.in', 'iitb.ac.in',
    'iitd.ac.in', 'iisc.ac.in', 'du.ac.in', 'jnu.ac.in'
  ],
  
  'government': [
    'gov.in', 'nic.in', 'mygov.in', 'digitalindia.gov.in',
    'incometax.gov.in', 'gst.gov.in', 'epfindia.gov.in',
    'uidai.gov.in', 'passport.gov.in', 'rto.gov.in',
    'irctc.co.in', 'indianrailways.gov.in'
  ],
  
  'travel': [
    'makemytrip.com', 'cleartrip.com', 'goibibo.com', 'yatra.com',
    'booking.com', 'agoda.com', 'airbnb.co.in', 'oyo.com',
    'redbus.in', 'abhibus.com', 'ticketgoose.com',
    'irctc.co.in', 'airindia.in', 'spicejet.com', 'indigo.com'
  ],
  
  'entertainment': [
    'hotstar.com', 'netflix.com', 'primevideo.com', 'zee5.com',
    'sonyliv.com', 'voot.com', 'altbalaji.com', 'eros.com',
    'gaana.com', 'spotify.com', 'jiosaavn.com', 'hungama.com',
    'bookmyshow.com', 'paytm.com'
  ],
  
  'news': [
    'timesofindia.com', 'hindustantimes.com', 'indianexpress.com',
    'thehindu.com', 'ndtv.com', 'india.com', 'zee.com',
    'aajtak.in', 'abpnews.com', 'news18.com', 'cnnnews18.com',
    'moneycontrol.com', 'livemint.com', 'economictimes.com'
  ],
  
  'healthcare': [
    'practo.com', 'lybrate.com', 'doconline.com', 'mfine.co',
    'apollo247.com', 'netmeds.com', 'pharmeasy.in', '1mg.com',
    'medlife.com', 'who.int', 'mohfw.gov.in', 'aiims.edu'
  ],
  
  'notifications': [
    'github.com', 'gitlab.com', 'bitbucket.org', 'sourceforge.net',
    'slack.com', 'teams.microsoft.com', 'zoom.us', 'meet.google.com',
    'calendly.com', 'doodle.com', 'trello.com', 'asana.com',
    'jira.atlassian.com', 'confluence.atlassian.com'
  ]
};

export async function classifyByDomain(sender: string): Promise<string | null> {
  const domain = sender.split('@')[1]?.toLowerCase();
  if (!domain) return null;
  
  for (const category in DOMAIN_CATEGORIES) {
    const domains = DOMAIN_CATEGORIES[category];
    for (let i = 0; i < domains.length; i++) {
      if (domain.indexOf(domains[i]) !== -1) {
        return category;
      }
    }
  }
  
  return null;
}
