import styles from './hero.module.scss'

export const Hero = () => {
  return (
    <section className={styles.heroContainer}>
      <h1 className={styles.title}>Enterprise Level Hero</h1>
      <p className={styles.description}>
        Custom styled with SCSS Modules.
      </p>
    </section>
  );
};