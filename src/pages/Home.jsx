import { useState } from "react";
import data from "../data";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Home() {
  // All extension cards (starts from data.js)
  const [extensions, setExtensions] = useState(data);
  // Selected filter: "all", "active", or "inactive"
  const [filter, setFilter] = useState("all");

  // Called by the filter buttons
  function handleFilterChange(newFilter) {
    setFilter(newFilter);
  }

  // Returns only the cards that match the current filter
  function getVisibleExtensions() {
    if (filter === "active") return extensions.filter((ext) => ext.isActive);
    if (filter === "inactive") return extensions.filter((ext) => !ext.isActive);
    return extensions;
  }

  // Flips isActive on one card
  function handleToggle(id) {
    setExtensions(
      extensions.map((ext) =>
        ext.id === id ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  }

  // Removes one card
  function handleRemove(id) {
    setExtensions(extensions.filter((ext) => ext.id !== id));
  }

  const visible = getVisibleExtensions();

  return (
    <main>
      <div className="logo">
        <img src="./assets/images/logo.svg" alt="logo" />
        <img src="./assets/images/icon-sun.svg" alt="sun" />
      </div>

      <div className="filters">
        <h1>Extensions List</h1>
        <div className="allbtn">
          {["all", "active", "inactive"].map((name) => (
            <Button
              key={name}
              label={name}
              isSelected={filter === name}
              onClick={() => handleFilterChange(name)}
            />
          ))}
        </div>
      </div>

      <div className="cards">
        {visible.length === 0 ? (
          <p>No extensions found</p>
        ) : (
          visible.map((ext) => (
            <Card
              key={ext.id}
              logo={ext.logo}
              name={ext.name}
              description={ext.description}
              isActive={ext.isActive}
              onToggle={() => handleToggle(ext.id)}
              onRemove={() => handleRemove(ext.id)}
            />
          ))
        )}
      </div>
    </main>
  );
}
