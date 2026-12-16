export type MenuItem = { slug: string; label: string; href: string; children: MenuItem[] };

const item = (label: string, slug: string, children: MenuItem[] = []): MenuItem => ({
  slug,
  label,
  href: `/services/${slug}`,
  children,
});

/** Three levels: category, service, capability. */
export const servicesMenu: MenuItem[] = [
  item("BIM Services", "bim-services", [
    item("Architectural BIM Services", "architectural-bim-services", [
      item("PDF to BIM Conversion Services", "pdf-to-bim"),
      item("CAD to BIM Conversion Services", "cad-to-bim-conversion"),
      item("Architectural Drawing Documentation", "architectural-drawing-documentation"),
      item("Construction Drawings", "construction-drawings"),
      item("Revit Modeling", "revit-modeling"),
    ]),
    item("Architectural 3D Modeling Services", "architectural-3d-modeling-services"),
    item("Structural BIM Services", "structural-bim-modeling"),
    item("Tekla BIM Services", "tekla-bim-services"),
    item("MEP Services", "mep", [
      item("MEP BIM Services", "mep-bim-services"),
      item("Mechanical BIM Services", "mechanical-bim-services"),
      item("Electrical BIM Services", "electrical-bim-services"),
      item("Plumbing BIM Services", "plumbing-bim-services"),
      item("MEP Clash Detection Services", "mep-clash-detection-services"),
      item("MEP Coordination Services", "mep-coordination-services"),
    ]),
    item("Revit Drafting Services", "revit-drafting-services"),
    item("Architectural Drafting Services", "architectural-drafting-services"),
    item("Mechanical Drafting Services", "mechanical-drafting-services"),
    item("Electrical Drafting Services", "electrical-drafting-services"),
    item("Plumbing Drafting Services", "plumbing-drafting-services"),
    item("Shop Drawings Services", "shop-drawings-services"),
    item("BIM Coordination Services", "bim-coordination-services"),
    item("Clash Detection Services", "clash-detection-services"),
    item("BIM Consulting Services", "bim-consulting-services"),
    item("4D Construction Simulation Services", "4d-construction-simulation-services"),
    item("CAD to BIM Services", "cad-to-bim-services"),
    item("Revit Family Creation Services", "revit-family-creation-services"),
  ]),
  item("Scan to BIM Services", "scan-to-bim-services", [
    item("Revit-Based Services", "revit-services", [
      item("Point Cloud to BIM Modeling", "point-cloud-to-bim"),
      item("As-Built BIM Modeling", "as-built-bim-modeling"),
      item("BIM for Renovation & Retrofit", "bim-for-renovation-and-retrofit"),
      item("Heritage & Historic Building BIM", "heritage-and-historic-building-bim"),
      item("BIM Coordination & Clash Detection", "bim-coordination"),
    ]),
    item("CAD-Based Services", "cad-based-services", [
      item("Scan to CAD Drafting", "scan-to-cad-drafting"),
      item("As-Built CAD Drawing Services", "as-built-drawings"),
    ]),
  ]),
  item("CAD Services", "cad-services", [
    item("CAD Drafting Services", "cad-drafting-services", [
      item("Architectural CAD Drafting Services", "architectural-cad-drafting"),
      item("Structural CAD Drafting Services", "structural-cad-drafting"),
      item("MEP CAD Drafting Services", "mep-cad-drafting"),
      item("Civil & Site CAD Drafting Services", "civil-site-cad-drafting"),
      item("CD Set Drafting Services", "cd-set-drafting"),
    ]),
    item("CAD Conversion Services", "cad-conversion-services", [
      item("PDF to CAD Conversion Services", "pdf-to-cad-conversion"),
      item("Sketch to CAD Conversion Services", "sketch-to-cad-conversion"),
      item("2D to 3D CAD Conversion Services", "2d-to-3d-cad-conversion"),
    ]),
    item("As-Built Drawing Services", "as-built-drawing-services", [
      item("Architectural As-Built Drawing Services", "architectural-as-built-drawing-services"),
      item("MEP & Structural As-Built Drawing Services", "mep-structural-as-built-drawing-services"),
    ]),
  ]),
  item("3D Rendering Services", "3d-rendering-services", [
    item("Architectural Rendering Services", "architectural-rendering-services", [
      item("3D Exterior Rendering Services", "3d-exterior-rendering-services"),
      item("3D Interior Rendering Services", "3d-interior-rendering-services"),
      item("3D Floor Plan Rendering Services", "3d-floor-plan-rendering-services"),
    ]),
    item("Architectural Walkthrough", "architectural-walkthrough", [
      item("3D Walkthrough & Animation Services", "3d-walkthrough-and-animation-services"),
      item("Birds Eye View Services", "birds-eye-view-services"),
    ]),
    item("Planning & Site Visualization Services", "planning-and-site-visualization-services", [
      item("Photomontage & Planning Visualization Services", "photomontage-and-planning-visualization-services"),
      item("3D Site Plan & Masterplan Rendering Services", "3d-site-plan-and-masterplan-rendering-services"),
    ]),
  ]),
  item("Façade BIM Services", "facade-bim-services", [
    item("Curtain Wall & Glazing BIM Services", "curtain-wall-modeling", [
      item("Curtain Wall BIM Modeling Services", "curtain-wall-bim-modeling"),
      item("Structural Glazing BIM Services", "structural-glazing-bim"),
    ]),
    item("Cladding & Panel BIM Services", "cladding-panel-bim", [
      item("Metal Panel & ACM Cladding BIM Services", "metal-panel-acm-cladding"),
      item("Skylight & Canopy BIM Modeling Services", "skylight-canopy-bim"),
    ]),
    item("Facade Documentation & Coordination Services", "facade-documentation-coordination", [
      item("Facade Shop & Fabrication Drawing Services", "facade-shop-fabrication-drawings"),
      item("Facade BOQ & Material Takeoff Services", "facade-boq-material-takeoff"),
    ]),
  ]),
  item("Shop Drawings & Details", "shop-drawings-details", [
    item("MEP Shop Drawing Services", "mep-shop-drawings"),
    item("Spool Drawing Services", "spool-drawings"),
    item("Architectural Shop Drawings & Details", "architectural-shop-drawings-details"),
    item("Structural Shop Drawings & Details", "structural-shop-drawings-details"),
  ]),
];
