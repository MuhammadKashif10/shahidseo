# Keyword cannibalisation decisions (KW-01, KW-02)

No URL was deleted, merged, redirected, noindexed or re-slugged. Overlaps were resolved by **differentiation**:
distinct titles (`seoTitle`), meta descriptions, on-page cluster blocks with distinct-angle anchors, and one pillar per cluster
(`data/blog-clusters.ts`). Merges need Search Console evidence and owner approval.

## Commercial pages
| Query intent | Owner URL | Change |
|---|---|---|
| junk removal dubai (head term) | `/` | Homepage H1 "Junk Removal in Dubai", answer-first copy, all services + areas |
| household / mixed-load junk | `/services/junk-removal-dubai` | Re-angled: H1 "Household Junk Removal in Dubai", title no longer leads with the head term |
| rubbish removal (bagged/excess waste) | `/services/rubbish-removal-dubai` | Scope limited to bags, packaging, event waste |
| same-day / urgent | `/services/same-day-junk-removal-dubai` | Time-sensitive intent; availability-based, no response-time promise |
| "which service do I need" | `/services` | New chooser table linking each need to one URL |

## Blog clusters (pillar → members)
| Cluster | Pillar | Consolidation candidates (review with GSC) |
|---|---|---|
| Cost | how-much-does-junk-removal-cost-in-dubai | estimate-cost ↔ factors-affect-prices |
| Fridge/AC | how-to-safely-dispose-of-refrigerators-ac-units-dubai | how-to-dispose-of-an-old-fridge ↔ fridge-removal-preparation-guide |
| Furniture donation/disposal | how-to-dispose-of-large-furniture-in-dubai | how-to-dispose-of-large-furniture ↔ where-to-dispose-and-donate-old-furniture |
| Appliances | where-to-recycle-and-dispose-appliances-in-dubai | — (donate vs dispose angles kept separate) |
| Moving | junk-removal-before-moving-house-in-dubai | — |
| Garden | how-to-dispose-of-garden-waste-in-dubai | — (service page owns the commercial query) |

## How to decide on a merge (after 8–12 weeks of data)
1. In GSC → Performance, filter the query; if two URLs swap positions for the same query and both get <50% of impressions, they compete.
2. Keep the URL with more clicks/links; 301 the other into it, move unique sections across, update `data/blog-clusters.ts` and internal links.
3. Record the decision here with date and evidence.
