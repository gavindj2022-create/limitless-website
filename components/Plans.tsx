import Link from "next/link";
import { GUARANTEE_LINE, PLANS, PLANS_HEADLINE } from "@/lib/site-content";
import s from "./Plans.module.css";

export default function Plans() {
  return (
    <section id="plans" className={s.plans} aria-labelledby="plans-heading">
      <div className={s.inner}>
        <h2 id="plans-heading" className={s.headline}>
          {PLANS_HEADLINE}
        </h2>
        <ul className={s.grid}>
          {PLANS.map((plan) => (
            <li
              key={plan.id}
              className={`${s.card} ${s[plan.id]} ${plan.popular ? s.popular : ""}`}
            >
              {plan.popular ? <span className={s.badge}>Most popular</span> : null}
              <h3 className={s.name}>{plan.name}</h3>
              <p className={s.price}>
                <strong>{plan.price}</strong>
                <span>{plan.cadence === "/mo" ? "/mo" : " one-time"}</span>
              </p>
              <ul className={s.bullets}>
                {plan.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <Link href="/book" className={s.cta}>
                Start with a free audit
              </Link>
            </li>
          ))}
        </ul>
        <p className={s.guarantee}>{GUARANTEE_LINE}</p>
      </div>
    </section>
  );
}
