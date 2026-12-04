// The ZionAmazon Privacy Policy, word for word as approved for the Amazon Ads API
// application. Do not edit the wording here without sign-off: Amazon reviews this page.
// The page renders this text as is. Only formatting is applied (headings, lists, links).
export const ZIONAMAZON_PRIVACY_MD = `# ZionAmazon Privacy Policy

**Effective date:** 4 December 2026

ZionAmazon is a software service operated by ZION4DIGITAL LLP, trading as Zion4commerce ("Zion4commerce", "we", "us"), a limited liability partnership registered in India (LLPIN ACU-4760), with its registered office at El Shaddai TC 48/707 (2), Haritha Nagar, Thrikkannapuram, Thiruvananthapuram, Kerala 695032, India. ZionAmazon is available at https://app.zion4commerce.com. Our website is https://zion4commerce.com.

This policy explains what data ZionAmazon collects, how we use and protect it, and how you can revoke access or ask us to delete it. It applies to people who use ZionAmazon and to Amazon sellers, vendors and advertisers who connect their accounts to it.

## 1. Data we collect

### Your ZionAmazon account
- Your name and email address.
- Your password, stored only as a one-way hash. We cannot read it.
- The companies you belong to and your role in each (owner, admin, analyst or viewer).

### Data from Amazon, only after you authorize it
When you connect a Seller Central or Vendor Central account through the Amazon Selling Partner API, we read:
- Orders: order and item IDs, dates, products, quantities, prices, fees and status.
- Finance transactions and settlement reports.
- Inventory, returns, catalog details, and sales and traffic reports.
- For vendors: vendor sales, inventory and traffic reports.

When you connect an Amazon Ads account through the Amazon Ads API, we read:
- Advertising profiles and portfolios.
- Sponsored Products campaigns, ad groups, keywords, product targets, negative keywords and product ads, with their settings, bids and budgets.
- Performance reports: impressions, clicks, spend, attributed sales and orders by day, placement, target, search term and product.

### Data you add
- Product costs, company costs (for example an agency fee) and exchange rates.
- Rules you create for your advertising.

### Activity records
- An audit log of changes made in your company: who made the change, what changed and when.
- A change log of every advertising change a rule planned or made, with the reason and Amazon's response.
- A count of AI features used and their size in tokens. We do not keep the text sent to or returned by AI.

### What we do not collect
- We do not store any Amazon buyer or customer personal data: no buyer names, addresses, emails or phone numbers. If Amazon includes any in a response, ZionAmazon removes it before saving.
- We do not use advertising, analytics or tracking cookies.

## 2. How we use the data
- To show your dashboards: sales, profit and loss, inventory and advertising performance.
- To run the advertising rules you create, within the limits you set.
- To provide support when you ask for it.

We do not sell your data. We do not use one client's data for another client, or to build benchmarks across clients. We do not use your data to advertise to you.

## 3. Changes to your Amazon Ads campaigns
ZionAmazon changes your campaigns only through rules that you or your team create.
- New rules start paused and in dry run. A dry run records what it would change and sends nothing to Amazon.
- A rule changes real campaigns only after a person sets it to live and confirms it.
- Every rule has limits: the largest change per run, a waiting period before it changes the same item again, the number of changes per run, and optional bid floors and caps.
- Very large changes wait for a person to approve them.
- Every change is recorded in a change log that cannot be edited.

## 4. AI features
Some features use AI to explain figures, draft a rule from your description, or suggest how to classify a finance line. When you use one, ZionAmazon sends only the figures needed for that task to Anthropic's Claude API. These are totals and changes, never buyer data. Anthropic processes this data under its Commercial Terms of Service, which do not allow it to train its models on customer content.

AI never calculates the figures on your dashboards and never changes anything on its own. A company owner can switch AI off for the whole company under Members.

## 5. How we protect the data
- All traffic to ZionAmazon is encrypted with HTTPS.
- The access tokens Amazon issues for your accounts are encrypted with AES-256-GCM before they are stored.
- Each company's data is kept separate by database row-level security. A user sees only the companies and accounts they are given access to.
- Zion4commerce platform staff can open client accounts to provide the service and support. Every change they make is recorded in the audit log under their own name, marked as platform staff.

## 6. Who processes the data for us
We use these providers to run ZionAmazon. Each receives only what it needs to provide its service.
- Supabase: database hosting, Mumbai, India
- Amazon Web Services: application servers, Mumbai, India
- Cloudflare: network security and traffic encryption
- Anthropic: AI features, only when you use one (see section 4)

We share data with anyone else only if the law requires it.

## 7. How long we keep data
- We keep your data while your Amazon account is connected and your company uses ZionAmazon.
- When you disconnect an Amazon account or ask us to delete your data, we delete that account's data within 30 days.
- Backups are overwritten within 7 days after that.
- We keep audit logs for 12 months after deletion, as a record of who changed what. They contain no Amazon sales or advertising data.

## 8. Revoking access and deleting data
You can revoke ZionAmazon's access at any time.
- **Seller Central or Vendor Central:** remove ZionAmazon under the apps and services you have authorized in your account settings.
- **Amazon Ads:** remove ZionAmazon from the apps you have authorized through Login with Amazon, in your Amazon account settings.

After you revoke access, ZionAmazon can no longer read from or change your accounts. To delete the data we already hold, email arjun@zion4commerce.com from the email address on your ZionAmazon account. We confirm when it is done.

## 9. Your rights
You can ask us to:
- Tell you what personal data we hold about you and how we use it.
- Correct or complete personal data that is wrong or incomplete.
- Delete your personal data.
- Withdraw your consent. Withdrawing is as easy as giving it: revoke access as described in section 8, or email us.

To use any of these rights, or to raise a complaint, contact our Grievance Officer (section 13). We reply within 30 days. If you are not satisfied with our answer, you can complain to the Data Protection Board of India.

**International users.** ZionAmazon stores data in India. If you use ZionAmazon from outside India, your data is transferred to and processed in India, under the protections in this policy.

## 10. Cookies and browser storage
- One cookie keeps you signed in.
- Two short-lived cookies, which expire after 15 minutes, protect the Amazon account connection step.
- Your light or dark theme choice is saved in your browser.

There are no other cookies.

## 11. Children
ZionAmazon is a business service and is not meant for anyone under 18.

## 12. Changes to this policy
If we change this policy, we update the effective date above. If a change affects how we use your Amazon data, we tell company owners by email before it takes effect.

## 13. Contact and Grievance Officer
ZION4DIGITAL LLP (Zion4commerce)
El Shaddai TC 48/707 (2), Haritha Nagar, Thrikkannapuram, Thiruvananthapuram, Kerala 695032, India

Grievance Officer: Arjun S, CEO, Zion4commerce
Email: arjun@zion4commerce.com
`;
