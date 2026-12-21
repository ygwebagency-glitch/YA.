import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  getActiveProcessSteps,
} from "@/content/process";

import ProcessHeading from "./components/ProcessHeading";
import ProcessJourney from "./components/ProcessJourney";
import ProcessMotion from "./components/ProcessMotion";

import styles from "./compact-process.module.css";

export default function Process() {
  const steps = getActiveProcessSteps();

  return (
    <ProcessMotion>
      <div className={styles.container}>
        <ProcessHeading />

        <ProcessJourney steps={steps} />

        <footer
          className={styles.footer}
          data-process-reveal
        >
          <span className={styles.signature}>
            YA. / THE E-COMMERCE JOURNEY
          </span>

          <Link
            href="/process"
            className={styles.link}
          >
            Explore full process

            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />
          </Link>
        </footer>
      </div>
    </ProcessMotion>
  );
}
