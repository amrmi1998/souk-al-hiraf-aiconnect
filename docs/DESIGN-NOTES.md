# Design notes

## Product question

Can an Arabic-speaking shopper describe an occasion and a budget naturally, then receive a grounded
recommendation without first learning the store's taxonomy?

## Decisions

1. **Catalog and chat share one screen.** The chat is not a floating afterthought. A visitor who does
   not want to connect an AI account can still search, filter, and compare products.
2. **The model gets constrained Arabic enums.** Category and occasion values match the catalog exactly.
   This avoids a fluent Arabic synonym producing an empty result.
3. **Grounding is part of the system prompt and the tool descriptions.** The assistant is told to search
   before recommending and to use the delivery tool before quoting delivery.
4. **Trust boundaries stay visible.** The header, hero, assistant note, tool results, and README all say
   that products and prices are demo data and that no order or payment happens here.
5. **RTL is structural, not mirrored decoration.** The document is `lang="ar" dir="rtl"`, layout uses
   logical CSS properties where direction matters, and Arabic headings do not use letter-spacing.
6. **No external product photography.** CSS arches and geometric patterns keep the demo self-contained
   and avoid presenting fictional products with misleading stock imagery.

## Accessibility checks

- Skip link to the catalog.
- Semantic header, nav, main, sections, aside, and footer.
- Labels for every filter control.
- Live result count and empty state.
- Visible focus outline.
- Touch targets at least 48px for filters and primary actions.
- Reduced-motion preference removes smooth scrolling.
- Product visuals are decorative and hidden from assistive technology; product facts remain in text.

An axe-core 4.13.0 run against WCAG 2A/2AA/2.2AA tags returned **0 violations** (27 passes,
1 incomplete) on the local page. Automated checks do not prove screen-reader quality. A production version still needs keyboard and
screen-reader testing with the embedded AI Connect element in the target browsers.

## Known limits

- The catalog is fictional and stored in memory.
- There is no production TensorPass site key in the repository.
- Delivery covers six demo governorates only.
- There is no cart, checkout, order, payment, inventory reservation, or customer account.
- The assistant's final answer quality depends on the visitor's connected model; the MCP tools constrain
  the facts it can retrieve, not every sentence it writes.

## Next product experiments

1. Compare inline chat against a popup on mobile task completion.
2. Test whether showing the exact tool result as product cards increases trust over text-only answers.
3. Add Arabic dialect variants as aliases while keeping canonical enum values in tool calls.
4. Measure how often visitors ask for unavailable governorates before expanding delivery coverage.
