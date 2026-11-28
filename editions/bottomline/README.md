# Bottom Line

Bottom Line is a separate app built from the same code as Reckon. It takes one business idea at a time and works it through with real numbers:
- what it costs to start, and how it is paid for;
- what it takes in over a year;
- what the running costs, the bank and the taxes take;
- what is left for the owner, and what that comes to for each hour of the owner's own work.

That result is set against simply putting the same money into government bonds. Each idea is then tested: what if interest rises, takings fall or prices go up, and which version of the business does work? The app is in English.

```
editions/bottomline/
  content/posts/<field>/<id>.json        the posts (same format as content/, see content/README.md)
  content/media/<id>/<file>              their images and clips
  content/media/films/<field>.*          the long films, their stills and subtitles
  public/                                favicon and icons (a receipt with its bottom line)
```

- **Run it:** `npm run dev -- --mode bottomline`.
- **Build it:** `npm run build` builds every app; this one goes to `dist/bottomline/`.
- **Publishing:** it is published from its own repository, which builds the commit of this repository named in its `instasmart.sha` (as Hun-56 does for Hungary 1956). This repository's own deploy leaves `dist/bottomline/` out.
- **New post:** `npm run content -- new <field> <slug> --edition bottomline`.
- **Check:** `npm run content` checks every app.
- **Ids:** post ids must be unique across all apps, because `explainers/` and the labs are shared.

## Sections

Sections reuse field ids, renamed in `fieldText`. There is one so far:

| field id | name | what belongs here |
|---|---|---|
| `economics` | Services | businesses that sell a service: car washes, laundries, repair shops, cleaning, storage |

Add a section when its first post is ready. Every section must have at least one post, because a test checks it. Likely next sections are food and drink, shops, property, farming and land, and side jobs.

## The case

Every post and film works through one concrete case, in a named country and setting, as a **model**: "here is our model car wash…". Keep to this order:

1. **The plan.** Where it is, how big it is, and whether the land or premises are bought or leased.
2. **The investment.** Every item it takes to open, as ranges, each with its source.
3. **The money.** How much is the owner's own money and how much is a loan. Use a loan that really exists, with its real conditions. Show the yearly repayment.
4. **A year of takings.** Price, volume and the seasons, month by month, with VAT taken out of the price.
5. **Running costs.** Include the owner's own time.
6. **Taxes and what's left.** The country's real taxes, in order, then how the money gets from the business to the owner. The **bottom line** is the owner's yearly income and their pay per hour of their own work.
7. **Against government bonds.** Put the owner's own money into the country's retail government bond at its current yield, with no work at all. Name the bond, the yield and its date.
8. **Stress test, and the version that works.** Test interest rates, takings, prices, and the exchange rate if the equipment is imported. Then show what would make the business work.

## Numbers

- Every figure is either **sourced** (a tariff, a price list, a law or official rate, a published article, a real listing) or **labelled as an assumption**. Give ranges where sources differ, and say whose figure each one is.
- Compute the model in code, so the narration, the pictures and the sums agree. Round sensibly.
- Use the figures in force when the post is written. Name the date of any rate that changes: exchange rates, interest rates, bond yields.
- **Money:** show amounts in euros at one stated exchange rate, giving its source and date, for example the MNB's official rate. Show the local currency where the local figure is the natural one: a price on the machine, a tariff, a tax cap.
- Say plainly that it is a model calculation from public figures, which readers should check for their own case. It is not financial or tax advice.
- If you aren't sure of a number, leave it out or label it an assumption.

## Tone

Plain, clear and fair, for a curious adult or a 16-year-old thinking about a first business. Be honest about what works and what doesn't. No hype, no get-rich promises, and no mockery of people who try. Speak to the reader as "you" ("if you open one…").
