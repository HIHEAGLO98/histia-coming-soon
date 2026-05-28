import { useIntlayer } from "next-intlayer/server";
import type { LocalesValues } from "intlayer";
import { PlaceholderLink } from "./PlaceholderLink";
import Image from "next/image";

interface ComingSoonPageProps {
  locale: LocalesValues;
}

export async function ComingSoonPage({ locale }: ComingSoonPageProps) {
  const content = useIntlayer("coming-soon", locale);

  const isFR = locale === "fr";

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "var(--color-bg)",
        fontFamily: "var(--font-family-sans, system-ui, sans-serif)",
      }}
    >
   
      {/* Main content */}
      <main
        role="main"
        className="coming-soon-main coming-soon-layout"
        style={{
          flex: 1,
          marginLeft: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(40px, 6vw, 100px)",
          minHeight: "100vh",
          gap: 32,
        }}
      >
        {/* Left: text content */}
        <div
          style={{
            maxWidth: 995, 
             width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 24, 
          }}
        >
          {/* Badge */}
          <div style={{ margin: 0, padding: 0 }}>
            <span
              style={{
                display: "inline-block",
                fontSize: "clamp(12px, 1vw, 14px)", 
                fontWeight: 500,
                letterSpacing: "0.5px", 
                textTransform: "uppercase",
                color: "var(--color-text-secondary)",
                background: "rgba(255, 255, 255, 0.08)", 
                border: "none", 
                borderRadius: "9999px",
                padding: "8px 20px",
              }}
            >
              {content.badge as string}
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              margin: 0,
              padding: 0,
              fontSize: "clamp(36px, 4.5vw, 64px)", 
              fontWeight: 600, 
              lineHeight: 1.1,
              color: "var(--color-text-primary)",
              letterSpacing: "-1px",
            }}
          >
            {content.title as string}
          </h1>

          {/* Subtitle with brand name */}
          <p
            style={{
              margin: 0,
              padding: 0,
              maxWidth: 639,
              fontSize: "clamp(16px, 2vw, 24px)",
              fontWeight: 400,
              lineHeight: "32px",
              letterSpacing: "0.02em",
              color: "#877EBC",
            }}
          >
            {isFR ? (
              <>
                Nous sommes encore en version bêta,
                <Image 
                  src="/images/icon.png" 
                  alt="" 
                  aria-hidden="true" 
                  width={25}
                  height={24}
                  style={{ 
                    display: "inline-block", 
                    verticalAlign: "middle",
                    margin: "0 6px", 
                    width: "24.67px", 
                    height: "24px",
                  }} 
                />
                <strong style={{ color: "var(--color-text-primary)", fontWeight: 600 }}>
                  Stolos
                </strong>{" "}
                n&apos;est pas encore complet, notre équipe travaille d&apos;arrache
                pied pour vous apporter cette page au plus vite !
              </>
            ) : (
              <>
                We&apos;re still in beta,
                <Image 
                  src="/images/icon.png" 
                  alt="" 
                  aria-hidden="true" 
                  width={25}
                  height={24}
                  style={{ 
                    display: "inline-block",
                    verticalAlign: "middle",
                    margin: "0 6px", 
                    width: "24.67px", 
                    height: "24px",
                  }} 
                />
                <strong style={{ color: "var(--color-text-primary)", fontWeight: 600 }}>
                  Stolos
                </strong>{" "}
                isn&apos;t complete yet, our team is working hard to bring you this
                page as soon as possible!
              </>
            )}
          </p>

          {/* placeholder link */}
          <div style={{ margin: 0, padding: 0, marginTop: 30 }}>
            <PlaceholderLink label={content.linkText as string} />
          </div>
        </div>

        {/* Right: mascotte */}
        <div
          aria-hidden="true"
          className="coming-soon-mascot"
          style={{
            flexShrink: 0,
            width: "100%",
            maxWidth: 383, 
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src={isFR ? "/images/mascot-fr.png" : "/images/mascot-en.png"}
            alt={isFR ? "Mascotte Stolos en construction" : "Stolos mascot under construction"}
            width={383} 
            height={ isFR ? 852 : 853} 
            style={{
              width: "100%", 
              height: "auto",
            }}
            priority
          />
        </div>
      </main>
    </div>
  );
}