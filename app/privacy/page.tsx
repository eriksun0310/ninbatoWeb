import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "隱私權政策 - 忍者信鴿 Ninbato",
  description:
    "忍者信鴿（Ninbato）App 的隱私權政策：說明資料收集、廣告與分析服務、您的選擇、資料儲存與聯絡方式。",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-primary">
          隱私權政策
        </h1>
        <p className="mb-8 text-sm text-foreground/60">
          最後更新日期：2026 年 12 月 17 日
        </p>

        <p className="mb-6 leading-relaxed">
          歡迎使用<strong>忍者信鴿（Ninbato / にんばと）</strong>
          ！本隱私權政策說明我們如何處理您在使用本 App
          時的資料。我們非常重視您的隱私。
        </p>

        <Section title="一、我們收集什麼資料">
          <p>
            本 App 沒有帳號系統，不需要註冊，也不要求您提供姓名、信箱或電話。您的學習進度與設定儲存在您的裝置上，我們不提供雲端同步。
          </p>
          <p>為了顯示廣告、改善內容與處理問題，以下資料會傳送到裝置之外：</p>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>使用情況</strong>
              ：例如開啟的畫面、選擇的級數、關卡的開始與完成、重聽、設定變更、購買流程與廣告解鎖，以及裝置型號、作業系統、App
              版本、語言和大略的所在地區。
            </li>
            <li>
              <strong>廣告資料</strong>
              ：例如廣告識別碼、IP 位址、裝置資訊，以及廣告的曝光與點擊。
            </li>
            <li>
              <strong>題目回報</strong>
              ：只有在您送出回報時才會傳送，包括回報原因、您填寫的說明、題目內容、裝置型號、作業系統與
              App 版本，以及一組 App 隨機產生的識別碼（不是手機的硬體編號，重新安裝後會重設），用來讓您查看自己的回報紀錄。請不要在說明中填寫個人資料。
            </li>
            <li>
              <strong>購買資料</strong>
              ：購買項目與交易識別碼，用來確認與恢復購買。付款由 Apple 或 Google
              處理，我們不會取得您的信用卡資料。
            </li>
          </ul>
        </Section>

        <Section title="二、第三方服務">
          <p>本 App 使用以下第三方服務，它們會依各自的隱私權政策處理資料：</p>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>Google AdMob</strong>
              （廣告）— 顯示橫幅廣告，以及您選擇觀看的獎勵廣告。Google
              可能使用廣告識別碼等資料來提供個人化廣告、限制廣告次數並評估成效。詳情請參閱{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline hover:text-primary/80"
              >
                Google 如何使用合作夥伴網站或應用程式的資料
              </a>
              。
            </li>
            <li>
              <strong>Google Firebase Analytics</strong>
              （使用分析）— 統計功能的使用情況，協助我們改善內容。詳情請參閱{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline hover:text-primary/80"
              >
                Google 隱私權政策
              </a>
              。
            </li>
            <li>
              <strong>RevenueCat</strong>
              （內購管理）—
              驗證與恢復應用程式內購買。RevenueCat
              會接收匿名的使用者識別碼、交易資料與裝置基本資訊。詳情請參閱{" "}
              <a
                href="https://www.revenuecat.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline hover:text-primary/80"
              >
                RevenueCat 隱私權政策
              </a>
              。
            </li>
          </ul>
          <p>
            本 App 也會連線到我們使用的伺服器與雲端儲存服務，用來下載音檔、檢查更新，以及接收您送出的題目回報。連線時，伺服器會收到您的
            IP 位址等必要的連線資訊。
          </p>
        </Section>

        <Section title="三、廣告與您的選擇">
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>iPhone / iPad</strong>
              ：App
              會先詢問是否允許追蹤。您可以選擇不允許，之後也能在「設定 → 隱私權與安全性 →
              追蹤」中更改。不允許時，廣告服務無法取得您的廣告識別碼（IDFA），但仍會顯示廣告。
            </li>
            <li>
              <strong>Android</strong>
              ：您可以在系統設定的「廣告」中刪除或重設廣告 ID。
            </li>
            <li>購買某個級數或全部解鎖後，對應的內容就不會再顯示橫幅廣告。</li>
          </ul>
          <p>
            我們不會出售您的資料，也不會要求定位權限。除了本政策說明的服務與法律要求外，我們不會將您的資料提供給其他人。
          </p>
        </Section>

        <Section title="四、資料儲存與刪除">
          <p>
            學習進度與設定儲存在您的裝置上，刪除 App 即可移除。
          </p>
          <p>
            題目回報儲存在我們的伺服器；使用分析、廣告與購買資料則由上述服務依其政策保存。刪除
            App 不會自動刪除這些資料。如果您想查詢或刪除題目回報，請透過下方的信箱聯絡我們，並附上回報的大約時間與內容，方便我們找到紀錄。
          </p>
        </Section>

        <Section title="五、兒童隱私">
          <p>
            本 App 不針對 13
            歲以下兒童設計。我們不會故意收集兒童的個人資訊。如果您發現有兒童向我們提供了個人資訊，請聯繫我們，我們將立即刪除相關資料。
          </p>
        </Section>

        <Section title="六、隱私權政策的變更">
          <p>
            我們可能會不定期更新本隱私權政策。任何變更將在本頁面公布，並更新「最後更新日期」。建議您定期查看本頁面。
          </p>
        </Section>

        <Section title="七、聯絡我們">
          <p>
            如果您對本隱私權政策有任何疑問，請透過以下方式聯繫我們：
          </p>
          <p>
            Email：{" "}
            <a
              href="mailto:connect.ptalk@gmail.com"
              className="text-primary underline hover:text-primary/80"
            >
              connect.ptalk@gmail.com
            </a>
          </p>
          <p>開發者：PTalk</p>
        </Section>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-semibold text-primary/90">{title}</h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}
