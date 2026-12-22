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
  if (path === "/services/air-conditioning-repair/") return null;

  const data = getGroupedLinksForPath(path);
  if (!data) return null;

  if (data.mode === "service-main") {
    return (
      <section className="faj-grouped-links" aria-label="Service areas and brands directory">
        <div className="container">
          {data.areaGroups.length > 0 && (
            <div className="faj-grouped-links__section">
              <div className="faj-grouped-links__header">
                <h2 className="faj-grouped-links__title">Service Coverage Areas by Region</h2>
                {data.areaHub && (
                  <a href={data.areaHub.href} className="faj-grouped-links__hub-link">
                    {data.areaHub.text}
                  </a>
                )}
              </div>
              <GroupGrid groups={data.areaGroups} />
            </div>
          )}

          {data.brandGroups.length > 0 && (
            <div className="faj-grouped-links__section">
              <div className="faj-grouped-links__header">
                <h2 className="faj-grouped-links__title">Brands We Repair by Category</h2>
                {data.brandHub && data.brandHub.href !== path && (
                  <a href={data.brandHub.href} className="faj-grouped-links__hub-link">
                    {data.brandHub.text}
                  </a>
                )}
              </div>
              <GroupGrid groups={data.brandGroups} />
            </div>
          )}
        </div>
      </section>
    );
  }

  if (data.mode === "hub") {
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

  return (
    <section className="faj-grouped-links" aria-label={data.heading}>
      <div className="container">
        <div className="faj-grouped-links__header">
          <h2 className="faj-grouped-links__title">{data.heading}</h2>
          {data.upLink && (
            <a href={data.upLink.href} className="faj-grouped-links__hub-link">
              {data.upLink.text}
            </a>
          )}
        </div>
        {data.links.length > 0 && (
          <ul className="faj-grouped-links__list">
            {data.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="faj-grouped-links__link">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
