import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export const generateProductPDF = async (products) => {
  // Create a temporary container for the PDF content
  const container = document.createElement("div");
  container.style.position = "absolute";
  container.style.left = "-9999px";
  container.style.top = "-9999px";
  container.style.width = "800px";
  container.style.backgroundColor = "white";
  container.style.fontFamily = "Arial, sans-serif";
  container.style.color = "#1f2937";

  // Header Section
  const header = document.createElement("div");
  header.style.display = "flex";
  header.style.alignItems = "center";
  header.style.justifyContent = "space-between";
  header.style.padding = "20px";
  header.style.borderBottom = "2px solid #e5e7eb";
  header.style.marginBottom = "30px";
  header.style.backgroundColor = "#f8fafc";

  // Logo placeholder (you can replace with actual logo)
  const logo = document.createElement("div");
  logo.style.width = "80px";
  logo.style.height = "80px";
  logo.style.backgroundColor = "#3b82f6";
  logo.style.borderRadius = "8px";
  logo.style.display = "flex";
  logo.style.alignItems = "center";
  logo.style.justifyContent = "center";
  logo.style.color = "white";
  logo.style.fontSize = "24px";
  logo.style.fontWeight = "bold";
  logo.textContent = "W";
  header.appendChild(logo);

  // Company info
  const companyInfo = document.createElement("div");
  companyInfo.style.textAlign = "right";

  const companyName = document.createElement("h1");
  companyName.textContent = "Wireeo";
  companyName.style.color = "#1f2937";
  companyName.style.margin = "0";
  companyName.style.fontSize = "32px";
  companyName.style.fontWeight = "bold";
  companyInfo.appendChild(companyName);

  const companyTagline = document.createElement("p");
  companyTagline.textContent = "Premium Electrical Solutions";
  companyTagline.style.color = "#6b7280";
  companyTagline.style.margin = "5px 0";
  companyTagline.style.fontSize = "14px";
  companyInfo.appendChild(companyTagline);

  const reportTitle = document.createElement("h2");
  reportTitle.textContent = "Customer Product Report";
  reportTitle.style.color = "#3b82f6";
  reportTitle.style.margin = "10px 0 0 0";
  reportTitle.style.fontSize = "18px";
  reportTitle.style.fontWeight = "600";
  companyInfo.appendChild(reportTitle);

  header.appendChild(companyInfo);
  container.appendChild(header);

  // Report info
  const reportInfo = document.createElement("div");
  reportInfo.style.display = "flex";
  reportInfo.style.justifyContent = "space-between";
  reportInfo.style.padding = "0 20px";
  reportInfo.style.marginBottom = "30px";

  const leftInfo = document.createElement("div");
  const generatedDate = document.createElement("p");
  generatedDate.textContent = `Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`;
  generatedDate.style.margin = "0";
  generatedDate.style.fontSize = "12px";
  generatedDate.style.color = "#6b7280";
  leftInfo.appendChild(generatedDate);

  const rightInfo = document.createElement("div");
  const totalProducts = document.createElement("p");
  totalProducts.textContent = `Total Products: ${products.length}`;
  totalProducts.style.margin = "0";
  totalProducts.style.fontSize = "12px";
  totalProducts.style.color = "#6b7280";
  totalProducts.style.textAlign = "right";
  rightInfo.appendChild(totalProducts);

  reportInfo.appendChild(leftInfo);
  reportInfo.appendChild(rightInfo);
  container.appendChild(reportInfo);

  // Add products
  products.forEach((product, index) => {
    const productDiv = document.createElement("div");
    productDiv.style.marginBottom = "40px";
    productDiv.style.border = "1px solid #e5e7eb";
    productDiv.style.borderRadius = "12px";
    productDiv.style.padding = "25px";
    productDiv.style.pageBreakInside = "avoid";
    productDiv.style.backgroundColor = "#ffffff";
    productDiv.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";

    // Product header
    const productHeader = document.createElement("div");
    productHeader.style.display = "flex";
    productHeader.style.alignItems = "center";
    productHeader.style.marginBottom = "20px";
    productHeader.style.paddingBottom = "15px";
    productHeader.style.borderBottom = "1px solid #e5e7eb";

    const productNumber = document.createElement("div");
    productNumber.style.width = "40px";
    productNumber.style.height = "40px";
    productNumber.style.backgroundColor = "#3b82f6";
    productNumber.style.borderRadius = "50%";
    productNumber.style.display = "flex";
    productNumber.style.alignItems = "center";
    productNumber.style.justifyContent = "center";
    productNumber.style.color = "white";
    productNumber.style.fontSize = "16px";
    productNumber.style.fontWeight = "bold";
    productNumber.style.marginRight = "15px";
    productNumber.textContent = index + 1;
    productHeader.appendChild(productNumber);

    // Product name
    const name = document.createElement("h2");
    name.textContent = product.name;
    name.style.color = "#1f2937";
    name.style.margin = "0";
    name.style.fontSize = "24px";
    name.style.fontWeight = "bold";
    productHeader.appendChild(name);

    productDiv.appendChild(productHeader);

    // Product details grid
    const detailsGrid = document.createElement("div");
    detailsGrid.style.display = "grid";
    detailsGrid.style.gridTemplateColumns = "1fr 1fr";
    detailsGrid.style.gap = "20px";
    detailsGrid.style.marginBottom = "25px";

    // Left column - Product info
    const leftColumn = document.createElement("div");

    // Product description
    const descriptionLabel = document.createElement("h3");
    descriptionLabel.textContent = "Description";
    descriptionLabel.style.color = "#374151";
    descriptionLabel.style.fontSize = "16px";
    descriptionLabel.style.fontWeight = "600";
    descriptionLabel.style.marginBottom = "8px";
    leftColumn.appendChild(descriptionLabel);

    const description = document.createElement("p");
    description.textContent = product.description;
    description.style.color = "#6b7280";
    description.style.margin = "0 0 20px 0";
    description.style.lineHeight = "1.6";
    description.style.fontSize = "14px";
    leftColumn.appendChild(description);

    // Product specifications
    const specsLabel = document.createElement("h3");
    specsLabel.textContent = "Specifications";
    specsLabel.style.color = "#374151";
    specsLabel.style.fontSize = "16px";
    specsLabel.style.fontWeight = "600";
    specsLabel.style.marginBottom = "8px";
    leftColumn.appendChild(specsLabel);

    const specsList = document.createElement("ul");
    specsList.style.margin = "0";
    specsList.style.paddingLeft = "20px";
    specsList.style.color = "#6b7280";
    specsList.style.fontSize = "14px";
    specsList.style.lineHeight = "1.5";

    // Add some sample specifications
    const specs = [
      `Product ID: ${product.id}`,
      product.rangeId ? `Range: ${product.rangeId}` : "Standard Range",
      "High Quality Materials",
      "Professional Installation Required",
      "Warranty: 2 Years",
    ];

    specs.forEach((spec) => {
      const li = document.createElement("li");
      li.textContent = spec;
      specsList.appendChild(li);
    });

    leftColumn.appendChild(specsList);

    // Right column - Product image
    const rightColumn = document.createElement("div");
    rightColumn.style.textAlign = "center";

    const imageLabel = document.createElement("h3");
    imageLabel.textContent = "Product Image";
    imageLabel.style.color = "#374151";
    imageLabel.style.fontSize = "16px";
    imageLabel.style.fontWeight = "600";
    imageLabel.style.marginBottom = "15px";
    rightColumn.appendChild(imageLabel);

    // Product image
    const imageContainer = document.createElement("div");
    imageContainer.style.width = "200px";
    imageContainer.style.height = "150px";
    imageContainer.style.margin = "0 auto";
    imageContainer.style.border = "1px solid #e5e7eb";
    imageContainer.style.borderRadius = "8px";
    imageContainer.style.overflow = "hidden";
    imageContainer.style.backgroundColor = "#f9fafb";

    const img = document.createElement("img");
    img.src = product.baseImageUrl;
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
    img.crossOrigin = "anonymous";
    imageContainer.appendChild(img);

    rightColumn.appendChild(imageContainer);

    detailsGrid.appendChild(leftColumn);
    detailsGrid.appendChild(rightColumn);
    productDiv.appendChild(detailsGrid);

    // Additional product notes
    const notes = document.createElement("div");
    notes.style.backgroundColor = "#f8fafc";
    notes.style.padding = "15px";
    notes.style.borderRadius = "8px";
    notes.style.border = "1px solid #e5e7eb";

    const notesTitle = document.createElement("h4");
    notesTitle.textContent = "Important Notes";
    notesTitle.style.color = "#374151";
    notesTitle.style.fontSize = "14px";
    notesTitle.style.fontWeight = "600";
    notesTitle.style.margin = "0 0 10px 0";
    notes.appendChild(notesTitle);

    const notesText = document.createElement("p");
    notesText.textContent =
      "This product is designed for professional electrical installations. Please ensure proper certification and safety standards are followed during installation. Contact our technical support team for detailed installation guides and specifications.";
    notesText.style.color = "#6b7280";
    notesText.style.margin = "0";
    notesText.style.fontSize = "12px";
    notesText.style.lineHeight = "1.5";
    notes.appendChild(notesText);

    productDiv.appendChild(notes);

    container.appendChild(productDiv);
  });

  // Footer Section
  const footer = document.createElement("div");
  footer.style.marginTop = "50px";
  footer.style.padding = "30px";
  footer.style.backgroundColor = "#f8fafc";
  footer.style.borderTop = "2px solid #e5e7eb";
  footer.style.borderRadius = "12px 12px 0 0";

  // Company contact info
  const contactSection = document.createElement("div");
  contactSection.style.textAlign = "center";
  contactSection.style.marginBottom = "20px";

  const contactTitle = document.createElement("h3");
  contactTitle.textContent = "Contact Information";
  contactTitle.style.color = "#1f2937";
  contactTitle.style.fontSize = "18px";
  contactTitle.style.fontWeight = "bold";
  contactTitle.style.margin = "0 0 15px 0";
  contactSection.appendChild(contactTitle);

  const contactGrid = document.createElement("div");
  contactGrid.style.display = "grid";
  contactGrid.style.gridTemplateColumns = "repeat(3, 1fr)";
  contactGrid.style.gap = "20px";
  contactGrid.style.maxWidth = "600px";
  contactGrid.style.margin = "0 auto";

  const contactItems = [
    { label: "Phone", value: "+1 (555) 123-4567" },
    { label: "Email", value: "info@wireeo.com" },
    { label: "Website", value: "www.wireeo.com" },
  ];

  contactItems.forEach((item) => {
    const contactItem = document.createElement("div");
    contactItem.style.textAlign = "center";

    const label = document.createElement("div");
    label.textContent = item.label;
    label.style.fontWeight = "600";
    label.style.color = "#374151";
    label.style.fontSize = "14px";
    label.style.marginBottom = "5px";
    contactItem.appendChild(label);

    const value = document.createElement("div");
    value.textContent = item.value;
    value.style.color = "#6b7280";
    value.style.fontSize = "14px";
    contactItem.appendChild(value);

    contactGrid.appendChild(contactItem);
  });

  contactSection.appendChild(contactGrid);
  footer.appendChild(contactSection);

  // Disclaimer
  const disclaimer = document.createElement("div");
  disclaimer.style.textAlign = "center";
  disclaimer.style.paddingTop = "20px";
  disclaimer.style.borderTop = "1px solid #e5e7eb";

  const disclaimerText = document.createElement("p");
  disclaimerText.textContent =
    "This report is generated electronically and contains confidential product information. For technical specifications and detailed installation guides, please contact our technical support team.";
  disclaimerText.style.color = "#9ca3af";
  disclaimerText.style.fontSize = "11px";
  disclaimerText.style.lineHeight = "1.4";
  disclaimerText.style.margin = "0";
  disclaimer.appendChild(disclaimerText);

  const copyright = document.createElement("p");
  copyright.textContent = `© ${new Date().getFullYear()} Wireeo. All rights reserved.`;
  copyright.style.color = "#9ca3af";
  copyright.style.fontSize = "11px";
  copyright.style.margin = "10px 0 0 0";
  disclaimer.appendChild(copyright);

  footer.appendChild(disclaimer);
  container.appendChild(footer);

  document.body.appendChild(container);

  try {
    // Generate canvas with better settings for professional layout
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      width: 800,
      height: container.scrollHeight,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 800,
      windowHeight: container.scrollHeight,
    });

    // Create PDF with better formatting
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    // Add first page
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Download PDF with professional filename
    const timestamp = new Date().toISOString().split("T")[0];
    const filename = `Wireeo-Customer-Report-${timestamp}.pdf`;
    pdf.save(filename);

    // Clean up
    document.body.removeChild(container);

    return true;
  } catch (error) {
    console.error("Error generating PDF:", error);
    document.body.removeChild(container);
    throw error;
  }
};
