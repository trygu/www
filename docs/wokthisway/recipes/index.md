---
layout: base
title: Recipes
description: Keto-friendly Asian recipes by Trygve Falch, author of Wok This Way.
---

<section class="recipe-index">
    <h1>Recipes</h1>
    {% if site.recipes.size > 0 %}
    {% include recipe-grid.html %}
    {% else %}
    <p>There are no recipes online at the moment. <a href="/wokthisway/">Explore Wok This Way →</a></p>
    {% endif %}
</section>
