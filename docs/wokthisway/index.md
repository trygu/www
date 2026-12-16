---
layout: base
hide-header: true
description: Explore Trygve Falch’s keto Asian cookbook, from rich ramen broths to cabbage-wrapped dumplings. Try a recipe at home or find Wok This Way on Amazon.
jsonld:
  "@context": https://schema.org
  "@type": Book
  name: "Wok This Way – A Keto Journey Through Asia"
  author:
    "@type": Person
    name: "Trygve Falch"
  datePublished: 2025-01-01
  description: A keto-friendly Asian cookbook filled with low-carb recipes, from ramen to dumplings, that bring joy and flavor to your table.
  image: https://falch.me/images/wokthisway.jpeg
  publisher: Self-Published
  url: "https://www.amazon.com/dp/B0F3P4BPRZ"
---

<section class="book-section">
    <div class="book-copy">
        <p class="eyebrow">{{ site.description }}</p>
        <h1>Wok <em>This Way</em></h1>
        <p class="lede">A low-carb cookbook for people who still crave ramen and dumplings.</p>
        <p>Wrap dumplings in tender napa cabbage. Dry-fry shirataki noodles for a firmer bite. Finish the bowl with a spoonful of homemade chili oil.</p>
        <div class="actions">
            <a class="button" href="{{ site.amazon }}" target="_blank" rel="noopener">Buy on Amazon <span aria-hidden="true">↗</span></a>
            <a href="#recipes">Try a recipe <span aria-hidden="true">↓</span></a>
        </div>
    </div>
    <a href="{{ site.amazon }}" target="_blank" rel="noopener" class="cover" aria-label="Buy Wok This Way on Amazon">
        <img src="/images/wok-cover.webp" width="800" height="1280" alt="Wok This Way – A Keto Journey Through Asia by Trygve Falch" fetchpriority="high">
    </a>
</section>

<section id="recipes">
    <h2 class="eyebrow">From the book</h2>
    {% include recipe-grid.html %}
</section>

<section class="book-end">
    <h2>No rice. No guilt. <em>Just good food.</em></h2>
    <p>Explore East Asian cooking through brothy and dry-style ramen, hotpots, dumplings, sauces and sides, with practical guidance on keto and intermittent fasting.</p>
    <a href="{{ site.amazon }}" target="_blank" rel="noopener" class="button">Find the book on Amazon <span aria-hidden="true">↗</span></a>
</section>

<aside class="next-book">
    <a href="/ketoizakaya/">
        <img src="/ketoizakaya/counter.webp" width="768" height="1024" loading="lazy" alt="">
        <div>
            <p class="eyebrow">My next cookbook</p>
            <h2>The Keto <em>Izakaya</em></h2>
            <p>From a hot wok to a shared table. A first look at the small plates, Korean banchan and dashi behind my next book.</p>
            <span class="read-recipe">Preview the book <span aria-hidden="true">→</span></span>
        </div>
    </a>
</aside>
