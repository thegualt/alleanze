# Alleanze

Giardino digitale in Markdown. Quartz genera il sito statico. GitHub Pages lo serve anche a PC spento.

## Anteprima

Servono Node.js 22 e npm 10.9.2 o successivo. Eseguire `npm ci`, poi `npm run build`. Per consultarlo in locale, dopo la verifica dei contenuti, eseguire `node quartz/bootstrap-cli.mjs build --serve`.

## Revisione e pubblicazione

La catechesi in lavorazione vive nel repository Git locale separato **Alleanze-privato**, senza remote. Il repository pubblico, comprese cronologia Git, rami, fork e richieste di modifica, può essere letto da chiunque. La revisione delle bozze si svolge nell'archivio privato. Prima di trasferire una pagina, Gualtiero approva quella versione, inclusi titolo, fonti, immagini e collegamenti. Copiare solo i singoli file approvati, con finali di riga LF. Registrare in `approvazioni.json` l'hash SHA-256 di ciascun file e un riferimento all'approvazione, senza riprodurre materiale privato. Il registro iniziale copre esclusivamente la navigazione tecnica. Il controllo ferma la build se trova file aggiunti o modificati rispetto al registro. La verifica automatica del registro non sostituisce la revisione prima del push.

Un collaboratore può proporre correzioni pubbliche con una pull request da un fork. Per l'accesso diretto Gualtiero invia personalmente l'invito. I collaboratori con scrittura possono modificare anche il registro. La decisione editoriale spetta a Gualtiero prima dell'invio al repository pubblico.

## Attivazione

Sul proprio account GitHub creare un repository pubblico vuoto `alleanze`, quindi collegare la copia locale e inviare solo `main`. In **Settings → Pages → Build and deployment**, selezionare **GitHub Actions**. Avviare **Alleanze su GitHub Pages** dalla scheda **Actions** se il primo push ha preceduto questa impostazione. Il workflow ricava l'indirizzo dalle impostazioni di Pages.

GitHub Free offre Pages da repository pubblici e Actions su runner standard pubblici. Il sito pubblicato ha un limite di 1 GB, una soglia indicativa di 100 GB/mese di banda e un timeout di distribuzione di 10 minuti. La soglia di 10 build all'ora non si applica al workflow personalizzato.

- [GitHub Pages e piano gratuito](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Limiti GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Costi e utilizzo GitHub Actions](https://docs.github.com/en/actions/concepts/billing-and-usage)
