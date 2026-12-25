import { getGroupedLinksForPath } from "../../site/grouped-links";
import "./GroupedInternalLinks.css";

function GroupGrid({ groups }) {
  return (
    <div className="faj-grouped-links__grid">
      {groups.map((group) => (
        <div key={group.id} id={`group-${group.id}`} className="faj-grouped-links__card">
          <h3 className="faj-grouped-links__group-title">{group.name}</h3>
          <ul className="faj-grouped-links__list faj-grouped-links__list--column">
            {group.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="faj-grouped-links__link">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function GroupedInternalLinks({ path }) {
  const data = getGroupedLinksForPath(path);
  if (!data || data.mode !== "hub") return null;

  return (
    <section className="faj-grouped-links" aria-label={data.heading}>
      <div className="container">
        <div className="faj-grouped-links__header">
          <h2 className="faj-grouped-links__title">{data.heading}</h2>
        </div>
        <GroupGrid groups={data.groups} />
      </div>
    </section>
  );
}
