export function render() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h2>System & Help</h2>
        <h3>About</h3>
        <p>This is a SAP ERP Clone built with HTML, CSS, and JavaScript.</p>
        <h3>Documentation</h3>
        <p>Refer to SAP Fiori guidelines for design.</p>
        <h3>Contact IT</h3>
        <button class="btn" onclick="openSupportModal()">Submit Support Ticket</button>
    `;
}

function openSupportModal() {
    const modalContent = `
        <h3>Support Ticket</h3>
        <form id="support-form">
            <div class="form-group">
                <label>Subject</label>
                <input type="text" name="subject" required>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea name="description" required></textarea>
            </div>
            <button type="submit" class="btn">Submit</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('support-form').addEventListener('submit', submitTicket);
}

function submitTicket(e) {
    e.preventDefault();
    // Mock submit
    alert('Ticket submitted');
    closeModal();
}
