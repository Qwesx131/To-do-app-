 function addItem() {
      const input = document.getElementById("itemInput");
      const list = document.getElementById("list");
      const value = input.value.trim();

      if (value !== "") {
        const li = document.createElement("li");
        li.textContent = value;
        list.appendChild(li);
        input.value = "";   // ryd feltet
        input.focus();      // cursor tilbage
      }
    }

    function clearInputs() {
      document.getElementById("itemInput").value = ""; // ryd tekstfeltet
      document.getElementById("list").innerHTML = "";  // ryd hele listen
    }

    // så man kan trykke Enter i stedet for knappen
    document.getElementById("itemInput").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        addItem();
      }
    });