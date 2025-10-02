export default function Head() {
  return (
    <>
      <title>Task Tracker</title>
      <meta
        name="description"
        content="Track your tasks with time tracking and daily notes"
      />

      {/* PWA manifest */}
      <link rel="manifest" href="/manifest.json" />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />

      {/* Apple touch icons */}
      <link
        rel="apple-touch-icon"
        sizes="120x120"
        href="/icons/apple-touch-icon-120x120.png"
      />

      <link
        rel="apple-touch-icon"
        sizes="152x152"
        href="/icons/apple-touch-icon-152x152.png"
      />

      {/* iOS full screen */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      {/* Theme color */}
      <meta name="theme-color" content="#4CAF50" />
    </>
  );
}
