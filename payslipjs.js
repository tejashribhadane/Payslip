document.getElementById("logoPreview").addEventListener("change", function(e) {
  let file = e.target.files[0];
  if (!file) return;

  let reader = new FileReader();
  reader.onload = function(event) {
    document.getElementById("companyLogo").src = event.target.result;
	
  };
  reader.readAsDataURL(file);
});

    
    
	
	function addEmployeeField() {
  const content = document.getElementById("empDetailss");

  // Create new field group
  const fieldGroup = document.createElement("div");
  fieldGroup.classList.add("extra-emp");
  fieldGroup.innerHTML = `
      <label>Enter Field</label>
      <input type="text" placeholder="New Field">
  `;

  content.appendChild(fieldGroup);
}
	
	// Function to add new earning row
	function addEarning() {
  const table = document.getElementById("earningsTable");
	
  const row = document.createElement("tr");
  row.classList.add("extra-earn");
  row.innerHTML = `
      <td><input type="text" placeholder="Earning Type"></td>
      <td><input type="number" class="earn" placeholder="Amount"></td>
  `;

  table.appendChild(row);
}
	
	
	function calculatePayslip() {
    let basic = parseFloat(document.getElementById("basic").value) || 0;
    let hra = parseFloat(document.getElementById("hra").value) || 0;
    let tax = parseFloat(document.getElementById("tax").value) || 0;
    let pf = parseFloat(document.getElementById("pf").value) || 0;
	let earn=0;
	document.querySelectorAll(".earn").forEach(input => earn += Number(input.value) || 0)
    let pvGross = basic + hra + earn;
    let pvDeductions = tax + pf;
    let pvNet = pvGross - pvDeductions;

    document.getElementById("pvGross").innerHTML = "₹ " + pvGross.toFixed(2);
    document.getElementById("pvDeductions").innerHTML = "₹ " + pvDeductions.toFixed(2);
    document.getElementById("pvNet").innerHTML = "₹ " + pvNet.toFixed(2);
	document.getElementById("totalEarningsDisplay").innerHTML = "₹ " + pvGross.toFixed(2);
	document.getElementById("totalDeductionsDisplay").innerHTML = "₹ " + pvDeductions.toFixed(2);
}

	function printPayslip() {
    window.print();
}

	function resetPayslip() {
	document.getElementById("companyLogo").src="";
    document.getElementById("logoPreview").style.display = "inline-block";
    document.getElementById("logoPreview").value = "";
	const monthInput = document.getElementById("payMonth");
    monthInput.value = "";
    monthInput.removeAttribute("data-value"); // remove formatted text
    document.getElementById("companyName").value = "";
	document.getElementById("companyAddress").value = "";
	document.getElementById("empName").value = "";
	document.getElementById("empId").value = "";
	document.getElementById("payPeriod").value = "";
	document.getElementById("paidDays").value = "";
	document.getElementById("lopDays").value = "";
	document.getElementById("payDate").value = "";
    document.getElementById("basic").value = "";
    document.getElementById("hra").value = "";
    document.getElementById("tax").value = "";
    document.getElementById("pf").value = "";
	document.getElementById("totalEarningsDisplay").innerHTML = "₹ 0.00";
	document.getElementById("totalDeductionsDisplay").innerHTML = "₹ 0.00";
    document.getElementById("pvGross").innerHTML = "₹ 0.00";
    document.getElementById("pvDeductions").innerHTML = "₹ 0.00";
    document.getElementById("pvNet").innerHTML = "₹ 0.00";
	
  document.querySelectorAll(".extra-emp, .extra-earn")
    .forEach(e => e.remove());
}