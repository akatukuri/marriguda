import { Reveal } from '../../components/Reveal/Reveal';

const villageFacts = [
  { label: 'Mandal', value: 'Marriguda (మర్రిగూడ)' },
  { label: 'Revenue division', value: 'Devarakonda' },
  { label: 'District & state', value: 'Nalgonda, Telangana' },
  { label: 'Gram Panchayat', value: 'Marriguda' },
  { label: 'Postal office', value: 'Marriguda Sub Office · 508245' },
  { label: 'Village population', value: '3,603 · Census 2011' },
  { label: 'Village area', value: '6.51 km² · Census 2011' },
  { label: 'Census village code', value: '577160 · 2011 directory' },
];

const mandalVillages = [
  'Anthampet',
  'Bhatla Palle',
  'Damera Bheeman Palle',
  'Indurthi',
  'Khudabaksh Palle',
  'Kondur',
  'Lankalapalle',
  'Marriguda',
  'Metichandapur',
  'Namapur',
  'Sarampet',
  'Somrajguda',
  'Tammad Palle',
  'Tirgandla Palle',
  'Vatti Palle',
  'Venkepalle',
  'Yergandlapalle',
];

export function VillageProfile() {
  return (
    <section className="village-profile section-pad" aria-labelledby="village-profile-title">
      <div className="container">
        <Reveal>
          <div className="village-profile__heading">
            <p className="eyebrow">Marriguda at a glance</p>
            <h2 id="village-profile-title">A village rooted in Nalgonda</h2>
            <p>
              Marriguda is a village in Marriguda mandal, within Devarakonda revenue division of
              Nalgonda district, Telangana.
            </p>
          </div>
        </Reveal>

        <dl className="village-profile__facts">
          {villageFacts.map((fact, index) => (
            <Reveal
              key={fact.label}
              className="village-profile__fact"
              delay={index * 0.035}
              variant="zoom-in"
            >
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </Reveal>
          ))}
        </dl>

        <div className="village-profile__lower">
          <Reveal variant="slide-left">
            <section className="village-profile__panel" aria-labelledby="village-politics-title">
              <p className="eyebrow">Representation</p>
              <h3 id="village-politics-title">Assembly &amp; Parliament</h3>
              <dl className="village-profile__representatives">
                <div>
                  <dt>Assembly constituency</dt>
                  <dd>Munugode</dd>
                </div>
                <div>
                  <dt>MLA elected in 2023</dt>
                  <dd>Komatireddy Raj Gopal Reddy · INC</dd>
                </div>
                <div>
                  <dt>Lok Sabha constituency</dt>
                  <dd>Bhongir</dd>
                </div>
                <div>
                  <dt>MP elected in 2024</dt>
                  <dd>Chamala Kiran Kumar Reddy · INC</dd>
                </div>
              </dl>
              <p className="village-profile__note">
                Representative names are tied to the latest election results cited below.
              </p>
            </section>
          </Reveal>

          <Reveal variant="slide-right">
            <section
              className="village-profile__panel village-profile__panel--villages"
              aria-labelledby="mandal-villages-title"
            >
              <p className="eyebrow">2011 Census directory</p>
              <h3 id="mandal-villages-title">Marriguda mandal villages</h3>
              <p className="village-profile__note">
                These are the 17 village entries in the 2011 Census directory; the count is
                historical and may differ from current Gram Panchayat lists.
              </p>
              <ul className="village-profile__village-list">
                {mandalVillages.map((village) => (
                  <li key={village}>{village}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <Reveal>
          <aside className="village-profile__sources" aria-label="Sources and data dates">
            <p>
              PIN 508245 also serves branch post offices in nearby villages. Census population and
              area are for Marriguda village in 2011, not a current estimate for the mandal or
              postal area. Information reviewed 4 December 2026.
            </p>
            <ul>
              <li>
                <a
                  href="https://nalgonda.telangana.gov.in/subdivision-blocks/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Nalgonda district divisions
                </a>
              </li>
              <li>
                <a
                  href="https://censusindia.gov.in/nada/index.php/catalog/138"
                  target="_blank"
                  rel="noreferrer"
                >
                  Census 2011 village directory
                </a>
              </li>
              <li>
                <a
                  href="https://censusindia.gov.in/nada/index.php/catalog/41215"
                  target="_blank"
                  rel="noreferrer"
                >
                  Census 2011 village codes
                </a>
              </li>
              <li>
                <a
                  href="https://nalgonda.telangana.gov.in/village-panchayats/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Nalgonda village &amp; panchayat list
                </a>
              </li>
              <li>
                <a
                  href="https://censusindia.gov.in/nada/index.php/catalog/6730"
                  target="_blank"
                  rel="noreferrer"
                >
                  Census 2011 population tables
                </a>
              </li>
              <li>
                <a
                  href="https://www.indiapost.gov.in/sites/PostalCircles/Telangana/Lists/PostOffices/TL_Pincode_12Nov2020.pdf#page=116"
                  target="_blank"
                  rel="noreferrer"
                >
                  India Post PIN listing
                </a>
              </li>
              <li>
                <a
                  href="https://www.eci.gov.in/Documents/Delimitation/DelimitationofParliamentaryAssemblyConstituenciesOrder-2008%28English%29.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  ECI constituency boundaries
                </a>
              </li>
              <li>
                <a
                  href="https://www.eci.gov.in/eci-backend/public/all_files/full-statistical-reports/telangana/2023/List_of_Successful_Candidates.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  ECI 2023 Assembly results
                </a>
              </li>
              <li>
                <a
                  href="https://www.eci.gov.in/eci-backend/public/all_files/GE-2024-statistical-report/4-List-Of-Successful-Candidate.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  ECI 2024 Lok Sabha results
                </a>
              </li>
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
