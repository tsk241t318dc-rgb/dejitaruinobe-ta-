/* =========================================

   AI開始

========================================= */

function startAI() {

    const freeText =

        document.getElementById("freeText").value.trim();

    analyzeFreeText(freeText);

    /* 未選択はおまかせ */

    if (!answers.food) {

        answers.food = "なんでも";

    }

    if (!answers.person) {

        answers.person = "友達";

    }

    if (!answers.budget) {

        answers.budget = "30000";

    }

    if (!answers.area) {

        answers.area = "どこでも";

    }

    if (!answers.mood) {

        answers.mood = "気軽";

    }

    if (!answers.fukui) {

        answers.fukui = "できれば";

    }

    document.getElementById("quiz").style.display = "none";

    document.getElementById("loading").style.display = "block";

    setTimeout(showResults, 700);

}

/* =========================================

   スコアリング

========================================= */

function calculateScore(restaurant) {

    let score = 0;

    const reasons = [];

    let foodMatched = false;

    /* 料理 */

    if (answers.food === "なんでも") {

        score += 10;

    } else if (

        restaurant.foods.includes(answers.food)

    ) {

        score += 50;

        foodMatched = true;

        reasons.push(

            `「${answers.food}」が食べられる`

        );

    } else {

        score -= 15;

    }

    /* 予算 */

    const budget = Number(answers.budget);

    if (restaurant.budget <= budget) {

        score += 15;

        reasons.push("予算内に収まりやすい");

    } else {

        const over =

            restaurant.budget - budget;

        score -= Math.min(

            20,

            Math.ceil(over / 1000) * 3

        );

    }

    /* 同行者 */

    if (

        restaurant.people.includes(answers.person)

    ) {

        score += 8;

        reasons.push(

            `${answers.person}で利用しやすい`

        );

    }

    /* エリア */

    if (answers.area === "どこでも") {

        score += 5;

    }

    else if (

        restaurant.area === answers.area

    ) {

        score += 18;

        reasons.push("希望エリアと一致");

    }

    else {

        score -= 3;

    }

    /* 福井駅 */

    if (

        answers.area === "福井駅" &&

        restaurant.station

    ) {

        score += 12;

        reasons.push("福井駅から利用しやすい");

    }

    /* 雰囲気 */

    if (

        restaurant.moods.includes(answers.mood)

    ) {

        score += 8;

        reasons.push(

            "希望する雰囲気に合う"

        );

    }

    /* 福井らしさ */

    if (answers.fukui === "強く") {

        score += restaurant.fukui * 1.5;

        reasons.push("福井らしさが高い");

    }

    else if (answers.fukui === "できれば") {

        score += restaurant.fukui * 0.5;

    }

    return {

        ...restaurant,

        score,

        reasons,

        foodMatched

    };

}

/* =========================================

   AI推薦

========================================= */

function showResults() {

    const scored =

        restaurants.map(calculateScore);

    /* 

       食べたい料理が一致する店を優先。

       その中で総合スコア順。

    */

    scored.sort((a, b) => {

        if (

            a.foodMatched !== b.foodMatched

        ) {

            return (

                Number(b.foodMatched) -

                Number(a.foodMatched)

            );

        }

        return b.score - a.score;

    });

    /* 最大10店舗 */

    const top = scored.slice(0, 10);

    /* AIメッセージ */

    let aiText = "";

    if (answers.food === "なんでも") {

        aiText =

            "食べたい料理を指定せず、予算・エリア・同行者・雰囲気・福井らしさを総合的に分析しました。";

    } else {

        aiText =

            `「${answers.food}」を最優先にして、`;

        aiText +=

            `${answers.person}で利用しやすく、`;

        aiText +=

            `1人${Number(answers.budget).toLocaleString()}円を基準に、`;

        aiText +=

            "エリア・雰囲気・福井らしさを総合的に分析しました。";

    }

    if (

        top.some(r => r.foodMatched)

    ) {

        aiText +=

            ` 「${answers.food}」を食べられる店舗を優先して表示しています。`;

    }

    document.getElementById("aiMessage").textContent =

        aiText;

    document.getElementById("resultCount").textContent =

        `${top.length}店舗を表示しています。`;

    /* 店舗表示 */

    const list =

        document.getElementById("restaurantList");

    list.innerHTML = "";

    top.forEach((restaurant, index) => {

        const div =

            document.createElement("div");

        div.className = "restaurant";

        const reason =

            restaurant.reasons.length > 0

            ? restaurant.reasons.join("・")

            : "あなたの条件を総合的に考慮して選びました";

        const foodBadge =

            restaurant.foodMatched

            ? `

                <span class="match">

                    ✓ ${answers.food}対応

                </span>

              `

            : "";

        div.innerHTML = `

            <div class="rank">

                🏆 ${index + 1}位

            </div>

            <h3>

                ${restaurant.name}

            </h3>

            ${foodBadge}

            <div class="tags">

                <span class="tag">

                    📍 ${restaurant.area}

                </span>

                <span class="tag">

                    🍽 ${restaurant.foods.join("・")}

                </span>

                <span class="tag">

                    💰 約${restaurant.budget.toLocaleString()}円~

                </span>

            </div>

            <p class="restaurant-description">

                ${restaurant.description}

            </p>

            <div class="reason">

                🤖

                <strong>

                    AIのおすすめ理由

                </strong>

                <br><br>

                ${reason}

            </div>

            <a

                class="map-button"

                href="${restaurant.map}"

                target="_blank"

                rel="noopener noreferrer">

                📍 Google Mapsで店舗を見る

            </a>

        `;

        list.appendChild(div);

    });

    document.getElementById("loading").style.display =

        "none";

    document.getElementById("result").style.display =

        "block";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/* =========================================

   リセット

========================================= */

function resetApp() {

    Object.keys(answers).forEach(key => {

        answers[key] = null;

    });

    document

        .querySelectorAll(".option")

        .forEach(option => {

            option.classList.remove("selected");

        });

    document.getElementById("freeText").value = "";

    document.getElementById("result").style.display =

        "none";

    document.getElementById("loading").style.display =

        "none";

    document.getElementById("quiz").style.display =

        "block";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

</script>

</body>

</html>
