const videoId = "rLF0n-MwL_E";

const sections = [
  {
    title: "రాత్రి ధన్యవాద ప్రార్థన",
    body: `ప్రభువైన యేసయ్యా, ఈ దినం మొత్తం మాకు తోడుగా నడిచినందుకు నీకు కృతజ్ఞతలు. నీ రక్షణ కిరీటం మా కుటుంబాన్ని కప్పి ఉంచింది. మా శ్రమలకు నీ ఆశీర్వాదం జోడించినందుకు మేము నీ పేరును స్తుతిస్తున్నాము.`
  },
  {
    title: "శాంతి కోసం ప్రার্থన",
    body: `ఈ రాత్రి మమ్మల్ని నీ శ్రాంతి నీడలో విశ్రాంతి తీసుకునేలా చేయుము. దోష భావాలను తొలగించుము, సవాళ్లను నీ క్రుశ్యంపై ఉంచి, మనస్సుకు శాంతిని ప్రసాదించుము.`
  },
  {
    title: "కుటుంబ రక్షణ ప్రార్థన",
    body: `మా ఇంటిని నీ పరిశుద్ధ రక్తంతో కప్పుము. ప్రతి గదిలో నీ సానిధ్యం నిండి ఉండి, చెడు బలాలు సమీపించకుండా కాపాడుము. మా పిల్లలకు నీ జ్ఞానం, ధైర్యం ప్రసాదించుము.`
  },
  {
    title: "నిద్ర ముందు మన్నింపు",
    body: `ఈ రోజు మేము చేసిన తప్పులకు నీ క్షమాపణ కోరుతున్నాము. మాకు నొప్పినిచ్చినవారిని మేము హృదయపూర్వకంగా క్షమిస్తున్నాము. నీ కృపలో మమ్మల్ని పునరుద్ధరించుము.`
  }
];

export default function Page() {
  return (
    <main>
      <h1>రాత్రి ప్రార్థన - యేసు క్రీస్తు</h1>
      <p className="subtitle">
        నిద్రకు ముందు యేసు క్రీస్తుతో సమాధానమవ్వండి. ఆన్‌లైన్ తెలుగు ప్రార్థన వీడియోను
        చూడండి, ఈ పదాలతో కలిసి ప్రార్థించండి.
      </p>
      <div className="video-wrapper">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title="Night Prayer - Telugu"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: 0 }}
        />
      </div>
      <section className="prayer-section">
        {sections.map((section) => (
          <article key={section.title} className="prayer-card">
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>
      <p className="blessing">
        యేసు నామంలో నీకు శాంతి, విశ్రాంతి, కొత్త ఆశీర్వాదంతో నిద్ర కలగాలని ప్రార్థిస్తున్నాము.
      </p>
      <footer>© {new Date().getFullYear()} రాత్రి ప్రార్థన | Telugu Night Prayer</footer>
    </main>
  );
}
