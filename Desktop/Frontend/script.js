const apiBase = "https://localhost:7265/api/invoices";

// Load all invoices
async function loadInvoices() {
  try {
    const response = await fetch(apiBase);
    if (!response.ok) throw new Error("Failed to fetch invoices");
    const invoices = await response.json();
    renderInvoiceTable(invoices);
  } catch (err) {
    document.querySelector(
      "#invoiceTable tbody"
    ).innerHTML = `<tr><td colspan="3" style="color:red;">${err.message}</td></tr>`;
  }
}

// Render invoice list in table
function renderInvoiceTable(invoices) {
  const tbody = document.querySelector("#invoiceTable tbody");
  tbody.innerHTML = "";

  invoices.forEach((inv) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${inv.invoiceID}</td>
      <td>${inv.customerName}</td>
      <td><button onclick="loadInvoiceDetails(${inv.invoiceID})">View</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Load single invoice details
async function loadInvoiceDetails(invoiceID) {
  try {
    const response = await fetch(`${apiBase}/${invoiceID}`);
    if (!response.ok) throw new Error("Failed to fetch invoice details");
    const invoice = await response.json();
    renderInvoiceDetails(invoice);
  } catch (err) {
    document.getElementById(
      "detailsContent"
    ).innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
}

// Render details
function renderInvoiceDetails(invoice) {
  const container = document.getElementById("detailsContent");
  container.innerHTML = `
    <h3>Invoice #${invoice.invoiceID}</h3>
    <p><strong>Customer:</strong> ${invoice.customerName}</p>
    <h4>Items</h4>
    <table>
      <thead>
        <tr>
          <th>Item ID</th>
          <th>Name</th>
          <th>Price ($)</th>
        </tr>
      </thead>
      <tbody>
        ${invoice.invoiceItems
          .map(
            (it) => `
          <tr>
            <td>${it.itemID}</td>
            <td>${it.name}</td>
            <td>${it.price}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

// Initial load
loadInvoices();
