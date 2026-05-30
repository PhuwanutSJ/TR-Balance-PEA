const feedersDiv = document.getElementById("feeders");

function createFeeders(){

    const phaseType =
    document.getElementById("phaseType").value;

    const count =
    parseInt(document.getElementById("feederCount").value);

    feedersDiv.innerHTML = "";

    for(let i=1;i<=count;i++){

        if(phaseType == "1"){

            feedersDiv.innerHTML += `

            <div class="feeder">

                <div class="feeder-title">
                    ฟีดเดอร์ ${i}
                </div>

                <div class="feeder-grid">

                    <div>
                        <label>แรงดัน (V)</label>

                        <input type="number"
                               id="voltage${i}"
                               value="0">
                    </div>

                    <div>
                        <label>กระแส (A)</label>

                        <input type="number"
                               id="current${i}"
                               value="0">
                    </div>

                </div>

            </div>

            `;

        }else{

            feedersDiv.innerHTML += `

            <div class="feeder">

                <div class="feeder-title">
                    ฟีดเดอร์ ${i}
                </div>

                <div class="feeder-grid">

                    <div>
                        <label>แรงดัน A (V)</label>

                        <input type="number"
                               id="va${i}"
                               value="0">
                    </div>

                    <div>
                        <label>แรงดัน B (V)</label>

                        <input type="number"
                               id="vb${i}"
                               value="0">
                    </div>

                    <div>
                        <label>แรงดัน C (V)</label>

                        <input type="number"
                               id="vc${i}"
                               value="0">
                    </div>

                    <div>
                        <label>กระแส A (A)</label>

                        <input type="number"
                               id="ia${i}"
                               value="0">
                    </div>

                    <div>
                        <label>กระแส B (A)</label>

                        <input type="number"
                               id="ib${i}"
                               value="0">
                    </div>

                    <div>
                        <label>กระแส C (A)</label>

                        <input type="number"
                               id="ic${i}"
                               value="0">
                    </div>

                </div>

            </div>

            `;
        }
    }
}

createFeeders();

document.getElementById("feederCount")
.addEventListener("change", createFeeders);

document.getElementById("phaseType")
.addEventListener("change", createFeeders);

function calculateLoad(){

    const phaseType =
    document.getElementById("phaseType").value;

    const transformerSize =
    parseFloat(document.getElementById("transformerSize").value) || 0;

    const feederCount =
    parseInt(document.getElementById("feederCount").value);

    const pf =
    parseFloat(document.getElementById("pf").value) || 0;

    const peaNo =
    document.getElementById("peaNo").value;

    const location =
    document.getElementById("location").value;

    let totalKVA = 0;

    let currentA = 0;
    let currentB = 0;
    let currentC = 0;

    if(phaseType == "1"){

        for(let i=1;i<=feederCount;i++){

            const voltage =
            parseFloat(
                document.getElementById(`voltage${i}`).value
            ) || 0;

            const current =
            parseFloat(
                document.getElementById(`current${i}`).value
            ) || 0;

            totalKVA +=
            (voltage * current * pf) / 1000;
        }

    }else{

        for(let i=1;i<=feederCount;i++){

            const va =
            parseFloat(document.getElementById(`va${i}`).value) || 0;

            const vb =
            parseFloat(document.getElementById(`vb${i}`).value) || 0;

            const vc =
            parseFloat(document.getElementById(`vc${i}`).value) || 0;

            const ia =
            parseFloat(document.getElementById(`ia${i}`).value) || 0;

            const ib =
            parseFloat(document.getElementById(`ib${i}`).value) || 0;

            const ic =
            parseFloat(document.getElementById(`ic${i}`).value) || 0;

            currentA += ia;
            currentB += ib;
            currentC += ic;

            totalKVA +=
            ((va * ia * pf) +
            (vb * ib * pf) +
            (vc * ic * pf)) / 1000;
        }
    }

    const percentLoad =
    (totalKVA / transformerSize) * 100;

    // =====================
    // กระแสสูงสุดต่อเฟส
    // =====================

    let maxCurrent = 0;

    if(phaseType == "1"){

        maxCurrent =
        (transformerSize * 1000) / 230;

    }else{

        maxCurrent =
        (transformerSize * 1000) /
        (Math.sqrt(3) * 400);
    }

    // =====================
    // กระแสรวมทุกเฟส
    // =====================

    const totalCurrent =
    currentA +
    currentB +
    currentC;

    // =====================
    // พิกัดรวมทั้ง 3 เฟส
    // =====================

    const totalMaxCurrent =
    maxCurrent * 3;

    let statusClass = "";
    let statusText = "";

    if(percentLoad <= 80){

        statusClass = "status-good";
        statusText = "✓ โหลดปกติ";

    }else if(percentLoad <= 100){

        statusClass = "status-mid";
        statusText = "⚠ เฝ้าระวัง";

    }else{

        statusClass = "status-high";
        statusText = "✗ เกินพิกัด";
    }

    // =====================
    // สีสถานะกระแสรวมต่อเฟส
    // =====================

    let totalCurrentColor = "";

    if(totalCurrent > totalMaxCurrent){

        totalCurrentColor = "color:#d32f2f;font-weight:bold;";

    }

    let resultHTML = `

        <h2>ผลการคำนวณ</h2>

        <div class="result-row">
            <span>โหลดรวม</span>
            <span>${totalKVA.toFixed(2)} kVA</span>
        </div>

        <div class="result-row">
            <span>กระแสรวม / พิกัดกระแสสูงสุด</span>

            <span style="${totalCurrentColor}">
                ${totalCurrent.toFixed(1)}
                /
                ${totalMaxCurrent.toFixed(1)} A
            </span>
        </div>

        <div class="result-row">
            <span>พิกัดกระแสสูงสุดต่อเฟส</span>

            <span>
                ${maxCurrent.toFixed(1)} A
            </span>
        </div>

        <div class="result-row">
            <span>% โหลด</span>
            <span>${percentLoad.toFixed(2)} %</span>
        </div>

        <div class="result-row">
            <span>สถานะโหลด</span>

            <span class="${statusClass}">
                ${statusText}
            </span>
        </div>

    `;

    let balanceText = "-";

    if(phaseType == "3"){

        const avgCurrent =
        (currentA + currentB + currentC) / 3;

        const unbalance =
        (Math.max(
            Math.abs(currentA-avgCurrent),
            Math.abs(currentB-avgCurrent),
            Math.abs(currentC-avgCurrent)
        ) / avgCurrent) * 100;

        if(unbalance <= 5){

            balanceText = "✓ Balance ดี";

        }else if(unbalance <= 10){

            balanceText = "⚠ ควรแก้ไข";

        }else{

            balanceText = "✗ ต้องแก้ไขทันที";
        }

        // =====================
        // สีแดงเมื่อเฟสเกินพิกัด
        // =====================

        let phaseAColor = "";
        let phaseBColor = "";
        let phaseCColor = "";

        if(currentA > maxCurrent){

            phaseAColor =
            "color:#d32f2f;font-weight:bold;";
        }

        if(currentB > maxCurrent){

            phaseBColor =
            "color:#d32f2f;font-weight:bold;";
        }

        if(currentC > maxCurrent){

            phaseCColor =
            "color:#d32f2f;font-weight:bold;";
        }

        resultHTML += `

            <hr>

            <div style="
                display:grid;
                grid-template-columns:1fr 1fr 1fr;
                gap:4px;
                text-align:center;
            ">

                <div class="phase-box">
                    <div>เฟส A</div>

                    <b style="${phaseAColor}">
                        ${currentA.toFixed(1)} A
                        <br>
                        ${maxCurrent.toFixed(1)}
                    </b>
                </div>

                <div class="phase-box">
                    <div>เฟส B</div>

                    <b style="${phaseBColor}">
                        ${currentB.toFixed(1)} A
                        <br>
                        ${maxCurrent.toFixed(1)}
                    </b>
                </div>

                <div class="phase-box">
                    <div>เฟส C</div>

                    <b style="${phaseCColor}">
                        ${currentC.toFixed(1)} A
                        <br>
                        ${maxCurrent.toFixed(1)}
                    </b>
                </div>

            </div>

            <div class="result-row">
                <span>UnBalance</span>
                <span>${unbalance.toFixed(2)} %</span>
            </div>

            <div class="result-row">
                <span>คำแนะนำ UnBalance</span>
                <span>${balanceText}</span>
            </div>

        `;
    }

    document.getElementById("result").innerHTML =
    resultHTML;

    let feederData = [];

    if(phaseType == "1"){

        for(let i=1;i<=feederCount;i++){

            feederData.push({

                feeder:i,

                voltage:
                document.getElementById(`voltage${i}`).value,

                current:
                document.getElementById(`current${i}`).value

            });
        }

    }else{

        for(let i=1;i<=feederCount;i++){

            feederData.push({

                feeder:i,

                va:
                document.getElementById(`va${i}`).value,

                vb:
                document.getElementById(`vb${i}`).value,

                vc:
                document.getElementById(`vc${i}`).value,

                ia:
                document.getElementById(`ia${i}`).value,

                ib:
                document.getElementById(`ib${i}`).value,

                ic:
                document.getElementById(`ic${i}`).value

            });
        }
    }

    saveHistory({

        peaNo:
        peaNo || "-",

        location:
        location || "-",

        gps:
        document.getElementById("gps").value || "-",

        transformer:
        transformerSize + " kVA",

        phaseType:
        phaseType,

        feederCount:
        feederCount,

        pf:
        pf,

        load:
        totalKVA.toFixed(2),

        percent:
        percentLoad.toFixed(2),

        status:
        statusText,

        currentA:
        currentA.toFixed(1),

        currentB:
        currentB.toFixed(1),

        currentC:
        currentC.toFixed(1),

        feederData:
        feederData,

        resultHTML:
        resultHTML,

        date:
        new Date().toLocaleString("th-TH")

    });
}

function saveHistory(data){

    let history = JSON.parse(
        localStorage.getItem("tr_history")
    ) || [];

    history.unshift(data);

    localStorage.setItem(
        "tr_history",
        JSON.stringify(history)
    );

    loadHistory();
}

function loadHistory(){

    const historyList =
    document.getElementById("historyList");

    let history = JSON.parse(
        localStorage.getItem("tr_history")
    ) || [];

    if(history.length === 0){

        historyList.innerHTML = `

            <div style="
                text-align:center;
                color:#777;
                padding:20px;
            ">
                ไม่มีประวัติการคำนวณ
            </div>

        `;

        return;
    }

    historyList.innerHTML = "";

    history.forEach((item,index)=>{

        let statusColor = "#4caf50";

        if(item.status.includes("เฝ้าระวัง")){

            statusColor = "#ff9800";

        }else if(item.status.includes("เกิน")){

            statusColor = "#d32f2f";
        }

        historyList.innerHTML += `

            <div class="history-item">

                <div class="history-top">

                    <div class="history-pea">
                        ${item.peaNo}
                    </div>

                    <div class="history-date">
                        ${item.date}
                    </div>

                </div>

                <div style="
                    font-size:12px;
                    color:#555;
                ">
                    ${item.location}
                </div>

                <div class="history-grid">

                    <div class="history-box">

                        <div class="history-box-title">
                            โหลดรวม
                        </div>

                        <div class="history-box-value">
                            ${item.load} kVA
                        </div>

                    </div>

                    <div class="history-box">

                        <div class="history-box-title">
                            % โหลด
                        </div>

                        <div class="history-box-value">
                            ${item.percent}%
                        </div>

                    </div>

                </div>

                <div class="history-status"
                     style="color:${statusColor};">

                    ${item.status}

                </div>

                <div class="history-buttons">

                    <button
                        class="pdf-history-btn"
                        onclick="exportHistoryPDF(${index})">

                        Export PDF
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteHistory(${index})">

                        ลบ
                    </button>

                </div>

            </div>

        `;
    });
}

function deleteHistory(index){

    let history = JSON.parse(
        localStorage.getItem("tr_history")
    ) || [];

    history.splice(index,1);

    localStorage.setItem(
        "tr_history",
        JSON.stringify(history)
    );

    loadHistory();
}

function exportHistoryPDF(index){

    alert("ใช้โค้ด export เดิมได้เลย");
}

function showPage(pageId,btn){

    document.getElementById("calcPage")
    .style.display = "none";

    document.getElementById("historyPage")
    .style.display = "none";

    document.getElementById(pageId)
    .style.display = "block";

    document.querySelectorAll(".menu-btn")
    .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");

    if(pageId === "historyPage"){

        loadHistory();
    }
}

function getLocation(){

    const gpsInput =
    document.getElementById("gps");

    gpsInput.value = "ถ่าแปปนึง...";

    navigator.geolocation.getCurrentPosition(

        function(position){

            gpsInput.value =
            position.coords.latitude.toFixed(6)
            + ", " +
            position.coords.longitude.toFixed(6);
        },

        function(error){

            gpsInput.value = "ไม่สามารถดึง GPS ได้";
        }

    );
}

function exportPDF(){

    const element =
    document.querySelector(".card");

    const peaNo =
    document.getElementById("peaNo").value || "TR";

    html2pdf()
    .from(element)
    .save(`TR_Balance_${peaNo}.pdf`);
}

loadHistory();