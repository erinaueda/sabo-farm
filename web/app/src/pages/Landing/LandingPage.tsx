import styles from './LandingPage.module.css'

export default function LandingPage() {
  return (
    <div className={styles.container}>
      <div className={styles.screen}>
        <h1>sabo-farm</h1>
        <a href="/field">畑へ行く</a>
      </div>
    </div>
  )
}
