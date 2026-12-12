// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import astrostudium from 'astrostudium';

export default defineConfig({
  site: 'https://studium.erikskopp.de',
  redirects: {
    '/chemie/grundlagen-der-chemie/': '/grundchem/',
    '/chemie/grundlagen-der-chemie/sauerstoff-und-chalkogene/': '/grundchem/wasser-und-sauerstoff/sauerstoff-und-chalkogene/',
    '/chemie/grundlagen-der-chemie/strontium-barium-radium/': '/grundchem/wasser-und-sauerstoff/strontium-barium-radium/',
    '/chemie/grundlagen-der-chemie/wasserhaerte-und-ionenaustausch/': '/grundchem/wasser-und-sauerstoff/wasserhaerte-und-ionenaustausch/',
    '/grundchem/wasserhaerte-und-ionenaustausch/': '/grundchem/wasser-und-sauerstoff/wasserhaerte-und-ionenaustausch/',
    '/grundchem/strontium-barium-radium/': '/grundchem/wasser-und-sauerstoff/strontium-barium-radium/',
    '/grundchem/sauerstoff-und-chalkogene/': '/grundchem/wasser-und-sauerstoff/sauerstoff-und-chalkogene/',
    '/grundchem/bohrsches-atommodell/': '/grundchem/atombau/bohrsches-atommodell/',
    '/grundchem/elektromagnetische-strahlung-und-relativitaet/': '/grundchem/atombau/elektromagnetische-strahlung-und-relativitaet/',
    '/grundchem/anregung-und-spektroskopie/': '/grundchem/atombau/anregung-und-spektroskopie/',
    '/grundchem/linienspektren-und-welle-teilchen/': '/grundchem/atombau/linienspektren-und-welle-teilchen/',
    '/chemie/organische-und-physikalische-chemie/': '/orgchem/',
    '/elektrotechnik/allgemeine-elektrotechnik-1/': '/aet1/',
    '/elektrotechnik/grundlagen-der-elektronik/': '/elektronik/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/': '/exphy1/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/': '/exphy1/skript/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/bewegte-bezugssysteme/': '/exphy1/skript/bewegte-bezugssysteme/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/bewegte-bezugssysteme/aequivalenzprinzip/': '/exphy1/skript/bewegte-bezugssysteme/aequivalenzprinzip/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/bewegte-bezugssysteme/foucault-pendel-und-zyklonen/': '/exphy1/skript/bewegte-bezugssysteme/foucault-pendel-und-zyklonen/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/bewegte-bezugssysteme/inertialsysteme-und-galilei-transformation/': '/exphy1/skript/bewegte-bezugssysteme/inertialsysteme-und-galilei-transformation/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/bewegte-bezugssysteme/rotierende-bezugssysteme/': '/exphy1/skript/bewegte-bezugssysteme/rotierende-bezugssysteme/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/systeme-von-massenpunkten/': '/exphy1/skript/systeme-von-massenpunkten/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/systeme-von-massenpunkten/drehimpuls-eines-teilchensystems/': '/exphy1/skript/systeme-von-massenpunkten/drehimpuls-eines-teilchensystems/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/systeme-von-massenpunkten/massenmittelpunkt/': '/exphy1/skript/systeme-von-massenpunkten/massenmittelpunkt/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/systeme-von-massenpunkten/reduzierte-masse/': '/exphy1/skript/systeme-von-massenpunkten/reduzierte-masse/',
    '/experimentalphysik/1-mechanik-und-thermodynamik/skript/systeme-von-massenpunkten/stoesse/': '/exphy1/skript/systeme-von-massenpunkten/stoesse/',
    '/experimentalphysik/1/': '/exphy1/',
    '/experimentalphysik/1/skript/': '/exphy1/skript/',
    '/experimentalphysik/1/skript/bewegte-bezugssysteme/': '/exphy1/skript/bewegte-bezugssysteme/',
    '/experimentalphysik/1/skript/bewegte-bezugssysteme/aequivalenzprinzip/': '/exphy1/skript/bewegte-bezugssysteme/aequivalenzprinzip/',
    '/experimentalphysik/1/skript/bewegte-bezugssysteme/foucault-pendel-und-zyklonen/': '/exphy1/skript/bewegte-bezugssysteme/foucault-pendel-und-zyklonen/',
    '/experimentalphysik/1/skript/bewegte-bezugssysteme/inertialsysteme-und-galilei-transformation/': '/exphy1/skript/bewegte-bezugssysteme/inertialsysteme-und-galilei-transformation/',
    '/experimentalphysik/1/skript/bewegte-bezugssysteme/rotierende-bezugssysteme/': '/exphy1/skript/bewegte-bezugssysteme/rotierende-bezugssysteme/',
    '/experimentalphysik/1/skript/systeme-von-massenpunkten/': '/exphy1/skript/systeme-von-massenpunkten/',
    '/experimentalphysik/1/skript/systeme-von-massenpunkten/drehimpuls-eines-teilchensystems/': '/exphy1/skript/systeme-von-massenpunkten/drehimpuls-eines-teilchensystems/',
    '/experimentalphysik/1/skript/systeme-von-massenpunkten/massenmittelpunkt/': '/exphy1/skript/systeme-von-massenpunkten/massenmittelpunkt/',
    '/experimentalphysik/1/skript/systeme-von-massenpunkten/reduzierte-masse/': '/exphy1/skript/systeme-von-massenpunkten/reduzierte-masse/',
    '/experimentalphysik/1/skript/systeme-von-massenpunkten/stoesse/': '/exphy1/skript/systeme-von-massenpunkten/stoesse/',
    '/mathematik/1/': '/maphy1/',
    '/mathematik/1/hausaufgaben/': '/maphy1/hausaufgaben/',
    '/mathematik/1/hausaufgaben/01/': '/maphy1/hausaufgaben/01/',
    '/mathematik/1/hausaufgaben/02/': '/maphy1/hausaufgaben/02/',
    '/mathematik/1/hausaufgaben/03/': '/maphy1/hausaufgaben/03/',
    '/mathematik/1/hausaufgaben/04/': '/maphy1/hausaufgaben/04/',
    '/mathematik/1/hausaufgaben/05/': '/maphy1/hausaufgaben/05/',
    '/mathematik/1/hausaufgaben/06/': '/maphy1/hausaufgaben/06/',
    '/mathematik/1/skript/': '/maphy1/skript/',
    '/mathematik/1/skript/beweise/': '/maphy1/skript/beweise/',
    '/mathematik/1/skript/beweise/beweismethoden/': '/maphy1/skript/beweise/beweismethoden/',
    '/mathematik/1/skript/beweise/vollstaendige-induktion/': '/maphy1/skript/beweise/vollstaendige-induktion/',
    '/mathematik/1/skript/komplexe-zahlen/': '/maphy1/skript/komplexe-zahlen/',
    '/mathematik/1/skript/komplexe-zahlen/eulerform-und-potenzen/': '/maphy1/skript/komplexe-zahlen/eulerform-und-potenzen/',
    '/mathematik/1/skript/komplexe-zahlen/komplexe-zahlen-grundlagen/': '/maphy1/skript/komplexe-zahlen/komplexe-zahlen-grundlagen/',
    '/mathematik/1/skript/komplexe-zahlen/komplexe-zahlen-polarform/': '/maphy1/skript/komplexe-zahlen/komplexe-zahlen-polarform/',
    '/mathematik/1/skript/komplexe-zahlen/wurzeln-und-gleichungen/': '/maphy1/skript/komplexe-zahlen/wurzeln-und-gleichungen/',
    '/mathematik/1/skript/logik-und-mengen/': '/maphy1/skript/logik-und-mengen/',
    '/mathematik/1/skript/logik-und-mengen/beweise-mit-mengen/': '/maphy1/skript/logik-und-mengen/beweise-mit-mengen/',
    '/mathematik/1/skript/logik-und-mengen/logik-und-notation/': '/maphy1/skript/logik-und-mengen/logik-und-notation/',
    '/mathematik/1/skript/logik-und-mengen/mengen-und-operationen/': '/maphy1/skript/logik-und-mengen/mengen-und-operationen/',
    '/mathematik/1/skript/logik-und-mengen/potenzmengen/': '/maphy1/skript/logik-und-mengen/potenzmengen/',
    '/mathematik/1/skript/relationen-und-funktionen/': '/maphy1/skript/relationen-und-funktionen/',
    '/mathematik/1/skript/relationen-und-funktionen/aequivalenz-und-ordnungsrelationen/': '/maphy1/skript/relationen-und-funktionen/aequivalenz-und-ordnungsrelationen/',
    '/mathematik/1/skript/relationen-und-funktionen/injektiv-und-surjektiv/': '/maphy1/skript/relationen-und-funktionen/injektiv-und-surjektiv/',
    '/mathematik/1/skript/relationen-und-funktionen/relationen-eigenschaften/': '/maphy1/skript/relationen-und-funktionen/relationen-eigenschaften/',
    '/mathematik/1/skript/relationen-und-funktionen/relationen-grundlagen/': '/maphy1/skript/relationen-und-funktionen/relationen-grundlagen/',
    '/mathematik/1/skript/relationen-und-funktionen/verkettung/': '/maphy1/skript/relationen-und-funktionen/verkettung/',
    '/mathematik/1/uebung/': '/maphy1/uebung/',
    '/mathematik/1/uebung/01/': '/maphy1/uebung/01/',
    '/mathematik/1/uebung/02/': '/maphy1/uebung/02/',
    '/mathematik/1/uebung/03/': '/maphy1/uebung/03/',
    '/mathematik/1/uebung/04/': '/maphy1/uebung/04/',
    '/mathematik/1/uebung/05/': '/maphy1/uebung/05/',
    '/mathematik/1/uebung/06/': '/maphy1/uebung/06/',
    '/mathematik/1/uebung/07/': '/maphy1/uebung/07/',
    '/mathematik/2/': '/maphy2/',
    '/mathematik/3/': '/maphy3/',
    '/praktika/fortgeschrittenenpraktikum-1/': '/fpraktikum1/',
    '/praktika/grundpraktikum-1/': '/grundphy1/',
    '/praktika/grundpraktikum-1/dichtebestimmung/': '/grundphy1/dichtebestimmung/',
    '/praktika/grundpraktikum-1/torsionsmodul/': '/grundphy1/torsionsmodul/',
    '/praktika/grundpraktikum-2/': '/grundphy2/',
    '/technik/technische-mechanik-1/': '/techmech1/',
    '/technik/technische-physik-1/': '/techphy1/',
    '/technik/technische-physik-2/': '/techphy2/',
    '/theoretische-physik/1-mechanik/': '/thphy1/',
    '/theoretische-physik/2-quantenmechanik/': '/thphy2/',
    '/theoretische-physik/3-elektrodynamik/': '/thphy3/',
    '/theoretische-physik/4-statistische-physik/': '/thphy4/',
  },
  integrations: [
    {
      name: 'studium-google-tag-manager',
      hooks: {
        'astro:config:setup': ({ command, injectScript }) => {
          if (command !== 'build') return;
          injectScript('page', `
            if (location.hostname === 'studium.erikskopp.de') {
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
              const script = document.createElement('script');
              script.async = true;
              script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KMRPJ8Q9';
              document.head.append(script);
            }
          `);
        },
      },
    },
    astrostudium({
      name: 'Technische Physik',
      logo: '/logo.svg',
      menu: [],
      editUrl: 'https://github.com/eskopp/Studium/edit/main/',
    }),
    mdx(),
    sitemap(),
  ],
});
