export const environment = {
  production: false,
  audience: {
    /** Global view counter key (countapi.mileshilliard.com — countapi.xyz is offline) */
    viewCounterKey: 'sivaraajc-portfolio-page-views',
    /** Secret query key: /private/audience?key=YOUR_KEY */
    statsAccessKey: 'sivaraaj-stats',
    /**
     * Free email alerts (FormSubmit → sivaraaj2001@gmail.com).
     * After deploy, open the site once and confirm FormSubmit’s activation email if alerts still don’t arrive.
     * For cloud log + private-page sync: deploy scripts/portfolio-audience-webhook.gs and paste that URL here.
     */
    webhookUrl: 'https://formsubmit.co/ajax/sivaraaj2001@gmail.com',
    /** Email for webhook notifications & mailto reports */
    notifyEmail: 'sivaraaj2001@gmail.com',
  },
};
