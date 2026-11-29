# Hosting and GoDaddy DNS migration

Provider documentation and public DNS were checked on November 27, 2026. Use your host dashboard's project-specific DNS instructions at cutover. These steps are for a future migration.

## Hosting options

| Host                 | How to publish                                                                                                              | Domain and cost considerations                                                                                                                                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Netlify**          | Manually upload the extracted `dist` folder or connect a repository and use `node build.mjs` with publish directory `dist`. | Recommended for keeping GoDaddy DNS and uploading an already-built site. Supports apex and www with managed HTTPS. The Free plan is usage-credit based. Check the current limits and account terms before choosing a plan.          |
| **Cloudflare Pages** | Direct Upload or a Git-based build. Upload `dist` or use `node build.mjs` and set output to `dist`.                         | Free tier includes 500 Git builds per month at the time checked. For a Pages apex domain, move authoritative DNS to Cloudflare while keeping GoDaddy as registrar if desired. Plan a full zone migration including mail and DNSSEC. |
| **GitHub Pages**     | Publish `dist` as a Pages artifact through GitHub Actions.                                                                  | GitHub Free supports Pages for public repositories. External DNS and enforced HTTPS are supported. Review GitHub's usage terms for a consulting website before selecting it.                                                        |

[Netlify deployment](https://docs.netlify.com/deploy/create-deploys/) · [Netlify pricing](https://www.netlify.com/pricing/) · [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/) · [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [GitHub custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Netlify and GoDaddy

1. **Save the current configuration.** In GoDaddy, open Domain Portfolio → mrbussey.com → DNS. Export the zone and record any forwarding settings. Keep the old site available through the cutover. The observed nameservers were `ns53.domaincontrol.com` and `ns54.domaincontrol.com`. The observed web records were two apex A records, `13.248.243.5` and `76.223.105.230`, and a `www` CNAME to `mrbussey.com`. Public MX records pointed to Google. Preserve the mail records, including MX, SPF, DKIM, and DMARC, and any unrelated verification records or subdomains. Refresh the baseline in GoDaddy before editing. [GoDaddy DNS management](https://www.godaddy.com/help/manage-dns-records-680) · [Export GoDaddy DNS records](https://www.godaddy.com/help/export-my-domains-zone-file-records-4166)
2. **Stage on the hosting URL.** Upload `dist` to Netlify. Test its `netlify.app` URL, including the CV, meeting link, legacy URLs, and missing-page behavior. In Domain management, add `www.mrbussey.com` and confirm both hosts are listed. Set `www.mrbussey.com` as the primary domain, matching the site's canonical URLs. Netlify adds the paired apex domain and redirects it to the primary once configured. [Assign a domain](https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/) · [Primary and paired domains](https://docs.netlify.com/manage/domains/manage-domains/manage-multiple-domains/)
3. **Replace only the website records.** Check Netlify's Pending DNS verification instructions. For its standard network with external DNS, the documented values are below. In GoDaddy DNS Records, select Edit beside the relevant record or Add New Record. Remove the extra old apex A record and any stale apex AAAA records that route web traffic to the previous host. Remove conflicting website forwarding if present. Leave nameservers in place. The CNAME value is a hostname, without `https://` or a path. Use the shortest practical TTL offered during the cutover. [Netlify external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) · [Edit a GoDaddy A record](https://www.godaddy.com/help/edit-an-a-record-19239) · [Edit a GoDaddy CNAME](https://www.godaddy.com/help/edit-a-cname-record-19237)

   | Type  | Name  | Value                                                              |
   | ----- | ----- | ------------------------------------------------------------------ |
   | A     | `@`   | `75.2.60.5` if Netlify confirms this standard-network target       |
   | CNAME | `www` | Your project's actual hostname, such as `your-project.netlify.app` |

4. **Confirm certificate coverage and redirects.** After records resolve to Netlify, check Domain management → HTTPS and wait for a valid certificate covering both names. If issuance stalls, inspect stale A/AAAA records, forwarding, and any restrictive CAA records against Netlify's guidance. DNS maps hostnames. Netlify handles HTTP-to-HTTPS and the apex-to-primary redirect. Test certificate validity before relying on HTTPS for either hostname. [Netlify HTTPS](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/) · [DNS and HTTPS troubleshooting](https://docs.netlify.com/manage/domains/troubleshooting-tips/)
5. **Verify the cutover.** Run the checks below. All four homepage addresses should reach `https://www.mrbussey.com/` with a final 200 and no certificate errors. Test a legacy deep link and the CV on the new domain. Compare MX to the saved baseline and send and receive a normal email through the existing mailbox.

```powershell
Resolve-DnsName mrbussey.com -Type A
Resolve-DnsName www.mrbussey.com -Type CNAME
Resolve-DnsName mrbussey.com -Type MX
$urls = @(
    'http://mrbussey.com/',
    'https://mrbussey.com/',
    'http://www.mrbussey.com/',
    'https://www.mrbussey.com/',
    'https://mrbussey.com/six-pillars%E2%84%A2',
    'https://www.mrbussey.com/assets/richard-k-bussey-cv.pdf'
)
foreach ($url in $urls) {
    curl.exe --silent --show-error --location --max-redirs 10 --output NUL --write-out "%{http_code} %{url_effective}\n" $url
}
```

If you need to roll back, restore the original apex and www web records and any forwarding from your export or notes. Leave the old host and its certificate active until the new site is stable. Cached answers can persist through their previous TTL. Keep the Netlify domain configuration active during rollback while some clients may still have cached Netlify records.
