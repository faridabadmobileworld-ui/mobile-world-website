import Link from "next/link";
import { birthdayPost } from "@/data/birthdayPost";
import { birthdayMoments, vivoTributePost as post } from "@/data/vivoTributePost";
import { BirthdayRecording } from "./BirthdayRecording";
import s from "./VivoTribute.module.css";

export function VivoTribute() {
  return <>
    <BirthdayRecording src={'/videos/' + post.slug + '.mp4'} poster={'/images/' + post.slug + '.webp'} moments={birthdayMoments}>
      <header className={s.heading}>
        <div className={s.date}>
          <svg aria-hidden="true" viewBox="0 0 51 26" width="46" height="24">
            <path d="M2 12v2m5-6v10m5-13v16m5-12v8m5-14v20m5-16v12m5-9v6m5-10v14m5-10v6m5-4v2" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
          </svg>
          <time dateTime="2026-12-27">27 दिसंबर 2026</time> · फ़रीदाबाद
        </div>
        <h1>{post.title}</h1>
        <p>vivo के Team Leader सर की आवाज़ में सुनिए, Tarun भैया के लिए उनका ख़ास तोहफ़ा।</p>
      </header>
    </BirthdayRecording>
    <details className={s.description}>
      <summary>इस Video में क्या है?</summary>
      <p>Mobile World के काउंटर के पास लाल और काली जैकेट में vivo के Team Leader सर माइक पर गा रहे हैं। बगल में Tarun भैया मुस्कुराते हैं और तालियाँ बजाते हैं। आख़िर में दोनों साथ खड़े हैं और फिर जश्न की तस्वीरें दिखती हैं।</p>
      <a href={'/videos/' + post.slug + '.mp4'}>पूरा Video अलग से खोलें · 2 मिनट 6 सेकंड</a>
    </details>
    <div className="rbody" dangerouslySetInnerHTML={{ __html: post.body }} />
    <nav className={s.links} aria-label="जन्मदिन की और यादें">
      <Link href={'/gallery/' + post.slug}>Gallery में Video देखें ↗</Link>
      <Link href={'/posts/' + birthdayPost.slug}>भैया के नाम Team की चिट्ठी पढ़ें →</Link>
    </nav>
  </>;
}
