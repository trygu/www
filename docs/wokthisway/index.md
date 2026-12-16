---
layout: base
project: wokthisway
hide-header: true
description: Explore Trygve Falch’s keto Asian cookbook, from rich ramen broths to cabbage-wrapped dumplings. Find Wok This Way on Amazon.
jsonld:
  "@context": https://schema.org
  "@type": Book
  "@id": https://falch.me/wokthisway/#book
  name: "Wok This Way – A Keto Journey Through Asia"
  author:
    "@type": Person
    "@id": https://falch.me/#author
    name: "Trygve Falch"
  datePublished: 2025-01-01
  description: A keto-friendly Asian cookbook filled with low-carb recipes, from ramen to dumplings, that bring joy and flavor to your table.
  image: https://falch.me/images/wokthisway.jpeg
  publisher: Self-Published
  url: https://falch.me/wokthisway/
  sameAs: "https://www.amazon.com/dp/B0F3P4BPRZ"
---

<section class="book-section">
    <div class="book-copy">
        <p class="eyebrow">{{ site.description }}</p>
        <h1>Wok <em>This Way</em></h1>
        <p class="lede">A low-carb cookbook for people who still crave ramen and dumplings.</p>
        <p>Wrap dumplings in tender napa cabbage. Dry-fry shirataki noodles for a firmer bite. Finish the bowl with a spoonful of homemade chili oil.</p>
        <div class="actions">
            <a class="button" href="{{ site.amazon }}" target="_blank" rel="noopener">Buy on Amazon <span aria-hidden="true">↗</span></a>
            {% if site.recipes.size > 0 %}
            <a href="#recipes">Try a recipe <span aria-hidden="true">↓</span></a>
            {% endif %}
        </div>
    </div>
    <a href="{{ site.amazon }}" target="_blank" rel="noopener" class="cover" aria-label="Buy Wok This Way on Amazon">
        <img src="/images/wok-cover.webp" width="800" height="1280" alt="Wok This Way – A Keto Journey Through Asia by Trygve Falch" fetchpriority="high">
    </a>
</section>

{% if site.recipes.size > 0 %}
<section id="recipes">
    <h2 class="eyebrow">Recipes</h2>
    {% include recipe-grid.html %}
</section>
{% endif %}

<section class="book-end">
    <h2>No rice. No guilt. <em>Just good food.</em></h2>
    <p>Explore East Asian cooking through brothy and dry-style ramen, hotpots, dumplings, sauces and sides, with practical guidance on keto and intermittent fasting.</p>
    <a href="{{ site.amazon }}" target="_blank" rel="noopener" class="button">Find the book on Amazon <span aria-hidden="true">↗</span></a>
</section>
