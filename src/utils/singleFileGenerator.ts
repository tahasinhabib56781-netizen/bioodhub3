import { BANGLADESH_AREAS_DATA } from "../data/bangladeshAreas";
import { INITIAL_SAMPLE_DONORS } from "../utils/donorLogic";

export function generateSingleFileHTML(): string {
  const jsonDatasetString = JSON.stringify(BANGLADESH_AREAS_DATA);
  const sampleDonorsString = JSON.stringify(INITIAL_SAMPLE_DONORS);

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BloodHub - বাংলাদেশ রক্তদাতা ডিরেক্টরি ও এলাকা সার্চ</title>
  <style>
    :root {
      --primary: #e11d48;
      --primary-dark: #be123c;
      --primary-light: #ffe4e6;
      --accent: #1e3a8a;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text: #0f172a;
      --text-muted: #64748b;
      --border: #e2e8f0;
      --success: #10b981;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
    body { background-color: var(--bg); color: var(--text); line-height: 1.5; padding-bottom: 40px; }
    header { background: #fff; border-bottom: 1px solid var(--border); padding: 14px 20px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; position: sticky; top: 0; z-index: 20; }
    .brand { display: flex; align-items: center; gap: 8px; }
    .brand h1 { font-size: 22px; font-weight: 800; color: var(--primary); letter-spacing: -0.5px; }
    .brand span { font-size: 11px; background: var(--primary-light); color: var(--primary-dark); padding: 2px 8px; border-radius: 999px; font-weight: 600; }
    .nav-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn { padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: 1px solid transparent; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-dark); }
    .btn-secondary { background: #f1f5f9; color: var(--text); border-color: var(--border); }
    .btn-secondary:hover { background: #e2e8f0; }
    .btn-success { background: #059669; color: #fff; }
    .btn-success:hover { background: #047857; }
    .btn-info { background: #0284c7; color: #fff; }
    .btn-info:hover { background: #0369a1; }
    .container { max-width: 1200px; margin: 20px auto; padding: 0 16px; display: grid; grid-template-columns: 340px 1fr; gap: 20px; }
    @media (max-width: 860px) { .container { grid-template-columns: 1fr; } }
    .card { background: var(--card-bg); border-radius: 12px; border: 1px solid var(--border); padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .card h2 { font-size: 16px; font-weight: 700; margin-bottom: 12px; color: var(--text); border-bottom: 1px solid var(--border); padding-bottom: 8px; }
    .form-group { margin-bottom: 14px; }
    .form-group label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 6px; color: #334155; }
    .form-control { width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border); font-size: 13px; outline: none; background: #fff; }
    .form-control:focus { border-color: var(--primary); box-shadow: 0 0 0 2px var(--primary-light); }
    .bg-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
    .bg-btn { padding: 6px 4px; border-radius: 6px; border: 1px solid var(--border); background: #f8fafc; font-size: 12px; font-weight: 700; cursor: pointer; text-align: center; }
    .bg-btn.active { background: var(--primary); color: #fff; border-color: var(--primary); }
    .status-box { margin-top: 12px; padding: 10px; border-radius: 8px; font-size: 12px; background: #f1f5f9; border: 1px solid var(--border); }
    .status-box.success { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
    .status-box.warning { background: #fffbeb; color: #92400e; border-color: #fde68a; }
    .algo-output { margin-top: 14px; background: #0f172a; color: #f8fafc; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 11px; }
    .algo-output h4 { color: #fda4af; margin-bottom: 6px; font-size: 11px; }
    .tag { display: inline-block; padding: 2px 6px; border-radius: 4px; background: #1e293b; color: #38bdf8; margin: 2px; font-size: 10px; }
    .donor-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
    .donor-card { border: 1px solid var(--border); border-radius: 10px; padding: 14px; background: #fff; display: flex; flex-col; justify-content: space-between; gap: 8px; }
    .donor-card:hover { border-color: var(--primary); box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .donor-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
    .donor-name { font-weight: 700; font-size: 14px; color: var(--text); }
    .donor-badge { background: var(--primary); color: #fff; padding: 2px 8px; border-radius: 6px; font-weight: 800; font-size: 12px; }
    .donor-detail { font-size: 12px; color: var(--text-muted); margin-bottom: 4px; }
    .modal-overlay { position: fixed; inset: 0; background: rgba(15,23,42,0.6); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 16px; }
    .modal-overlay.hidden { display: none; }
    .modal { background: #fff; border-radius: 12px; width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto; padding: 20px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.2); }
    .modal-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 10px; margin-bottom: 14px; }
    .close-btn { background: none; border: none; font-size: 18px; cursor: pointer; color: var(--text-muted); }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <h1>BloodHub</h1>
      <span>বাংলাদেশ রক্তদাতা ডিরেক্টরি</span>
    </div>
    <div class="nav-actions">
      <button class="btn btn-primary" onclick="openModal('registerModal')">+ রক্তদাতা হোন</button>
      <button class="btn btn-info" onclick="openModal('accountModal')">⚙️ প্রোফাইল আপডেট</button>
      <button class="btn btn-secondary" onclick="openModal('masterModal')">📋 মাস্টার ডাটাবেজ</button>
      <button class="btn btn-secondary" onclick="openModal('devModal')">👨‍💻 পরিচিতি</button>
    </div>
  </header>

  <div class="container">
    <!-- Left: Search Panel -->
    <div class="card">
      <h2>🔍 রক্ত অনুসন্ধান করুন</h2>
      <div class="form-group">
        <label>রক্তের গ্রুপ:</label>
        <div class="bg-grid" id="bgGrid"></div>
      </div>
      <div class="form-group">
        <label>জেলা / উপজেলা (বাংলা বা English):</label>
        <input type="text" id="areaInput" class="form-control" value="শার্শা" placeholder="যেমন: শার্শা, Sharsha, সাভার...">
      </div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        <button class="btn btn-primary" style="justify-content:center;" onclick="performSearch()">🔍 অনুসন্ধান করুন</button>
        <button class="btn btn-secondary" style="justify-content:center;" onclick="openGoogleMap()">📍 গুগল ম্যাপে এলাকা দেখুন</button>
      </div>

      <div id="statusBox" class="status-box">🔄 অনুসন্ধান করতে বাটনে চাপুন</div>

      <div class="algo-output" id="algoOutput">
        <h4>⚡ AreaCatalog আউটপুট:</h4>
        <div id="tokensList">টোকেন: অপেক্ষমাণ</div>
        <div id="variantsList" style="margin-top:6px;">ভেরিয়েন্ট: অপেক্ষমাণ</div>
      </div>
    </div>

    <!-- Right: Matched Donors -->
    <div class="card">
      <h2>উপযুক্ত রক্তদাতাদের তালিকা (<span id="matchCount">0</span> জন)</h2>
      <div class="donor-grid" id="donorGrid"></div>
    </div>
  </div>

  <!-- Registration Modal -->
  <div id="registerModal" class="modal-overlay hidden">
    <div class="modal">
      <div class="modal-header">
        <h3 style="font-size:16px; font-weight:700;">রক্তদাতা নিবন্ধন</h3>
        <button class="close-btn" onclick="closeModal('registerModal')">&times;</button>
      </div>
      <form id="regForm" onsubmit="handleRegistration(event)">
        <div class="form-group">
          <label>নাম:*</label>
          <input type="text" id="regName" class="form-control" required placeholder="পূর্ণ নাম">
        </div>
        <div class="form-group">
          <label>রক্তের গ্রুপ:*</label>
          <select id="regBg" class="form-control"></select>
        </div>
        <div class="form-group">
          <label>মোবাইল নম্বর (০১৭xxxxxxxx):*</label>
          <input type="text" id="regPhone" class="form-control" required placeholder="017xxxxxxxx">
        </div>
        <div class="form-group">
          <label>বর্তমান ঠিকানা (জেলা ও উপজেলা সহ):*</label>
          <input type="text" id="regPresent" class="form-control" required placeholder="যেমন: দক্ষিণ বুরুজ বাগান, শার্শা, যশোর">
        </div>
        <div class="form-group">
          <label>স্থায়ী ঠিকানা:*</label>
          <input type="text" id="regPermanent" class="form-control" required placeholder="স্থায়ী ঠিকানা">
        </div>
        <div class="form-group">
          <label>পেশা:*</label>
          <input type="text" id="regProfession" class="form-control" required placeholder="পেশা">
        </div>
        <div class="form-group">
          <label>শেষ রক্তদানের তারিখ (YYYY-MM-DD):</label>
          <input type="date" id="regLastDonated" class="form-control">
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
          <div class="form-group">
            <label>বয়স ১৮+?</label>
            <select id="regAge" class="form-control"><option value="Yes">Yes</option><option value="No">No</option></select>
          </div>
          <div class="form-group">
            <label>ওজন ৪৫+ কেজি?</label>
            <select id="regWeight" class="form-control"><option value="Yes">Yes</option><option value="No">No</option></select>
          </div>
          <div class="form-group">
            <label>রক্তদানে সক্ষম?</label>
            <select id="regAvail" class="form-control"><option value="OK">OK</option><option value="Not OK">Not OK</option></select>
          </div>
          <div class="form-group">
            <label>জটিল রোগ আছে?</label>
            <select id="regMed" class="form-control"><option value="No">No</option><option value="Yes">Yes</option></select>
          </div>
        </div>
        <button type="submit" class="btn btn-success" style="width:100%; justify-content:center;">নিবন্ধন সম্পূর্ণ করুন</button>
      </form>
    </div>
  </div>

  <!-- Account Modal -->
  <div id="accountModal" class="modal-overlay hidden">
    <div class="modal">
      <div class="modal-header">
        <h3 style="font-size:16px; font-weight:700;">প্রোফাইল আপডেট</h3>
        <button class="close-btn" onclick="closeModal('accountModal')">&times;</button>
      </div>
      <div style="display:flex; gap:6px; margin-bottom:12px;">
        <input type="text" id="lookupPhone" class="form-control" placeholder="নিবন্ধিত মোবাইল নম্বর">
        <button class="btn btn-info" onclick="lookupAccount()">তথ্য লোড</button>
      </div>
      <form id="accForm" onsubmit="handleAccountUpdate(event)" style="display:none;">
        <input type="hidden" id="accOriginalPhone">
        <div class="form-group">
          <label>নাম:</label>
          <input type="text" id="accName" class="form-control" required>
        </div>
        <div class="form-group">
          <label>রক্তের গ্রুপ:</label>
          <select id="accBg" class="form-control"></select>
        </div>
        <div class="form-group">
          <label>মোবাইল নম্বর:</label>
          <input type="text" id="accPhone" class="form-control" required>
        </div>
        <div class="form-group">
          <label>বর্তমান ঠিকানা:</label>
          <input type="text" id="accPresent" class="form-control" required>
        </div>
        <div class="form-group">
          <label>স্থায়ী ঠিকানা:</label>
          <input type="text" id="accPermanent" class="form-control" required>
        </div>
        <div class="form-group">
          <label>পেশা:</label>
          <input type="text" id="accProfession" class="form-control" required>
        </div>
        <div class="form-group">
          <label>শেষ রক্তদানের তারিখ:</label>
          <input type="date" id="accLastDonated" class="form-control">
        </div>
        <button type="submit" class="btn btn-info" style="width:100%; justify-content:center;">পরিবর্তন সেভ করুন</button>
      </form>
    </div>
  </div>

  <!-- Master Database Modal -->
  <div id="masterModal" class="modal-overlay hidden">
    <div class="modal" style="max-width:800px;">
      <div class="modal-header">
        <h3 style="font-size:16px; font-weight:700;">মাস্টার ডাটাবেজ</h3>
        <button class="close-btn" onclick="closeModal('masterModal')">&times;</button>
      </div>
      <div style="overflow-x:auto; max-height:400px;">
        <table style="width:100%; font-size:12px; border-collapse:collapse;" id="masterTable">
          <thead>
            <tr style="background:#f1f5f9; text-align:left;">
              <th style="padding:6px;">নাম</th>
              <th style="padding:6px;">গ্রুপ</th>
              <th style="padding:6px;">ফোন</th>
              <th style="padding:6px;">বর্তমান ঠিকানা</th>
              <th style="padding:6px;">পেশা</th>
            </tr>
          </thead>
          <tbody id="masterTbody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Developer Modal -->
  <div id="devModal" class="modal-overlay hidden">
    <div class="modal">
      <div class="modal-header">
        <h3 style="font-size:16px; font-weight:700;">প্রতিষ্ঠাতা ও ডেভেলপার</h3>
        <button class="close-btn" onclick="closeModal('devModal')">&times;</button>
      </div>
      <div style="font-size:13px; line-height:1.8;">
        <p><strong>নাম:</strong> মো: তাহাসিন হাবীব</p>
        <p><strong>পিতার নাম:</strong> মো: আহসান হাবীব</p>
        <p><strong>মাতার নাম:</strong> মোছা: নাসরিন আক্তার</p>
        <p><strong>বয়স:</strong> ১৪ বছর</p>
        <p><strong>মোবাইল নম্বর:</strong> ০১৭১৬৪৪৮০০৭</p>
        <p><strong>ঠিকানা:</strong> দক্ষিণ বুরুজ বাগান, শার্শা, যশোর, খুলনা, বাংলাদেশ</p>
      </div>
    </div>
  </div>

  <script>
    // Embedded Complete Dataset & Core Algorithms (Python zero-modification port)
    const DATASET = ${jsonDatasetString};
    const SAMPLE_DONORS = ${sampleDonorsString};

    const EXTRA_ALIASES = {
      "barishal": ["barisal"],
      "chattogram": ["chittagong"],
      "cumilla": ["comilla"],
      "jashore": ["jessore"],
      "bogura": ["bogra"],
      "chapai nawabganj": ["chapainawabganj", "chapai nawabganj"],
      "cox s bazar": ["cox's bazar", "coxs bazar", "cox bazar"],
      "moulvibazar": ["maulvibazar", "moulvi bazar"],
      "brahmanbaria": ["brahmanbaria", "brahman bariya"],
      "jhalokati": ["jhalokathi"],
      "patuakhali": ["patuakhali"],
      "rangamati": ["rangamati"],
      "khagrachhari": ["khagrachari"],
    };

    const BENGALI_DIGITS = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    const PUNCTUATION_RE = /[\\s,.;:!?/\\\\|()[\\]{}<>"'\`~@#$%^&*_+=-]+/g;
    const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
    const PHONE_RE = /^01[3-9][0-9]{8}$/;

    function normalize_text(value) {
      if (value === null || value === undefined) value = "";
      let text = String(value).normalize("NFKC");
      text = text.replace(/[০-৯]/g, d => BENGALI_DIGITS[d] || d);
      text = text.toLowerCase();
      text = text.replace(PUNCTUATION_RE, " ");
      return text.trim().split(/\\s+/).filter(Boolean).join(" ");
    }

    function _aliases(name_en, name_bn) {
      const aliases = new Set([normalize_text(name_en), normalize_text(name_bn)]);
      const extra = EXTRA_ALIASES[normalize_text(name_en)] || [];
      for (const item of extra) aliases.add(normalize_text(item));
      aliases.delete("");
      return aliases;
    }

    function _contains_phrase(text, phrase) {
      return (" " + text + " ").includes(" " + phrase + " ");
    }

    class Location {
      constructor(p) {
        this.division_en = p.division_en;
        this.division_bn = p.division_bn;
        this.district_id = p.district_id;
        this.district_en = p.district_en;
        this.district_bn = p.district_bn;
        this.upazila_id = p.upazila_id;
        this.upazila_en = p.upazila_en;
        this.upazila_bn = p.upazila_bn;
        this.district_aliases = p.district_aliases;
        this.upazila_aliases = p.upazila_aliases;
      }
      get area_index() {
        return \`district:\${this.district_id} upazila:\${this.district_id}:\${this.upazila_id}\`;
      }
    }

    class AreaCatalog {
      constructor(locations) {
        this.locations = locations;
      }
      find_address_location(address) {
        const normalized = normalize_text(address);
        if (!normalized) return null;
        for (const loc of this.locations) {
          let distFound = false;
          for (const alias of loc.district_aliases) {
            if (_contains_phrase(normalized, alias)) { distFound = true; break; }
          }
          if (!distFound) continue;
          for (const alias of loc.upazila_aliases) {
            if (_contains_phrase(normalized, alias)) return loc;
          }
        }
        return null;
      }
      search_tokens(area) {
        const normalized = normalize_text(area);
        if (!normalized) return [];
        const tokens = new Set();
        for (const loc of this.locations) {
          for (const alias of loc.upazila_aliases) {
            if (_contains_phrase(normalized, alias)) {
              tokens.add(\`upazila:\${loc.district_id}:\${loc.upazila_id}\`);
              break;
            }
          }
          for (const alias of loc.district_aliases) {
            if (_contains_phrase(normalized, alias)) {
              tokens.add(\`district:\${loc.district_id}\`);
              break;
            }
          }
        }
        return Array.from(tokens).sort();
      }
      get_search_variants(area) {
        const normalized = normalize_text(area);
        const variants = new Set();
        if (normalized) variants.add(normalized);
        for (const loc of this.locations) {
          let matched = false;
          for (const alias of loc.district_aliases) {
            if (_contains_phrase(normalized, alias)) { matched = true; break; }
          }
          if (!matched) {
            for (const alias of loc.upazila_aliases) {
              if (_contains_phrase(normalized, alias)) { matched = true; break; }
            }
          }
          if (matched) {
            loc.district_aliases.forEach(a => variants.add(a));
            loc.upazila_aliases.forEach(a => variants.add(a));
          }
        }
        return Array.from(variants).filter(Boolean).sort();
      }
    }

    let catalog = null;
    function get_area_catalog() {
      if (catalog) return catalog;
      const locations = [];
      for (const div of DATASET) {
        for (const dist of (div.districts || [])) {
          const dist_id = normalize_text(dist.name);
          for (const upz of (dist.upazilas || [])) {
            locations.push(new Location({
              division_en: div.name,
              division_bn: div.bn_name,
              district_id: dist_id,
              district_en: dist.name,
              district_bn: dist.bn_name,
              upazila_id: normalize_text(upz.name),
              upazila_en: upz.name,
              upazila_bn: upz.bn_name,
              district_aliases: _aliases(dist.name, dist.bn_name),
              upazila_aliases: _aliases(upz.name, upz.bn_name),
            }));
          }
        }
      }
      catalog = new AreaCatalog(locations);
      return catalog;
    }

    // Storage and Validation Logic
    function getDonors() {
      try {
        const raw = localStorage.getItem("bloodhub_donors_single");
        if (!raw) {
          localStorage.setItem("bloodhub_donors_single", JSON.stringify(SAMPLE_DONORS));
          return SAMPLE_DONORS;
        }
        return JSON.parse(raw);
      } catch { return SAMPLE_DONORS; }
    }
    function saveDonors(donors) {
      localStorage.setItem("bloodhub_donors_single", JSON.stringify(donors));
    }

    function three_months_ago() {
      const ref = new Date();
      let month = ref.getMonth() + 1 - 3;
      let year = ref.getFullYear();
      if (month <= 0) { month += 12; year -= 1; }
      const days = new Date(year, month, 0).getDate();
      const day = Math.min(ref.getDate(), days);
      return new Date(year, month - 1, day);
    }

    function is_eligible(donor) {
      const norm = v => normalize_text(v).replace(/\\s+/g, "");
      const ageOk = norm(donor.age_verified) === "yes";
      const wtOk = norm(donor.weight_verified) === "yes";
      const avOk = norm(donor.availability) === "ok";
      const medOk = norm(donor.medical_restriction) === "no";
      let dateOk = true;
      if (donor.last_donated) {
        const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(donor.last_donated);
        if (match) {
          const d = new Date(parseInt(match[1]), parseInt(match[2])-1, parseInt(match[3]));
          dateOk = d <= three_months_ago();
        } else { dateOk = false; }
      }
      return ageOk && wtOk && avOk && medOk && dateOk;
    }

    function validate_donor(data) {
      const req = ["name","blood_group","phone","address_present","address_permanent","profession","age_verified","weight_verified","availability","medical_restriction"];
      if (req.some(k => !String(data[k] || "").trim())) {
        return { valid: false, title: "তথ্য অসম্পূর্ণ", message: "শেষ রক্তদানের তারিখ ছাড়া বাকি সব ঘর পূরণ করা বাধ্যতামূলক।" };
      }
      const phoneNorm = normalize_text(data.phone).replace(/[^0-9]/g, "");
      data.phone = phoneNorm;
      if (!BLOOD_GROUPS.includes(data.blood_group)) {
        return { valid: false, title: "ভুল রক্তের গ্রুপ", message: "সঠিক রক্তের গ্রুপ নির্বাচন করুন।" };
      }
      const loc = get_area_catalog().find_address_location(data.address_present);
      if (!PHONE_RE.test(phoneNorm) || !loc) {
        return { valid: false, title: "যাচাই ব্যর্থ", message: "আপনার স্থায়ী ঠিকানা ও মোবাইল নম্বরের সমস্যা আছে, দয়া করে ঠিক করুন" };
      }
      data.area_index = loc.area_index;
      return { valid: true, data };
    }

    // UI Controllers
    let currentSelectedBg = "O+";
    function initUI() {
      const grid = document.getElementById("bgGrid");
      grid.innerHTML = BLOOD_GROUPS.map(bg => \`
        <button class="bg-btn \${bg === currentSelectedBg ? 'active' : ''}" onclick="selectBg('\${bg}')">\${bg}</button>
      \`).join("");

      const regBg = document.getElementById("regBg");
      const accBg = document.getElementById("accBg");
      regBg.innerHTML = BLOOD_GROUPS.map(bg => \`<option value="\${bg}">\${bg}</option>\`).join("");
      accBg.innerHTML = BLOOD_GROUPS.map(bg => \`<option value="\${bg}">\${bg}</option>\`).join("");

      performSearch();
    }

    function selectBg(bg) {
      currentSelectedBg = bg;
      initUI();
    }

    function performSearch() {
      const area = document.getElementById("areaInput").value.trim();
      const cat = get_area_catalog();
      const tokens = cat.search_tokens(area);
      const variants = cat.get_search_variants(area);

      document.getElementById("tokensList").innerHTML = "টোকেন: " + (tokens.length ? tokens.map(t => \`<span class="tag">\${t}</span>\`).join("") : "নেই");
      document.getElementById("variantsList").innerHTML = "ভেরিয়েন্ট: " + (variants.length ? variants.slice(0, 10).map(v => \`<span class="tag">\${v}</span>\`).join("") : "নেই");

      const donors = getDonors();
      const matched = donors.filter(d => {
        if (d.blood_group !== currentSelectedBg) return false;
        if (!is_eligible(d)) return false;
        const idx = d.area_index || "";
        return tokens.some(t => idx.includes(t));
      });

      document.getElementById("matchCount").innerText = matched.length;
      const status = document.getElementById("statusBox");
      if (matched.length > 0) {
        status.className = "status-box success";
        status.innerText = "✅ " + matched.length + " জন উপযুক্ত রক্তদাতা পাওয়া গেছে!";
      } else {
        status.className = "status-box warning";
        status.innerText = "⚠️ '" + area + "' এলাকায় " + currentSelectedBg + " গ্রুপের উপযুক্ত দাতা পাওয়া যায়নি।";
      }

      const grid = document.getElementById("donorGrid");
      if (matched.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:#64748b;">কোনো রক্তদাতা পাওয়া যায়নি। অন্য এলাকা লিখে চেষ্টা করুন।</div>';
      } else {
        grid.innerHTML = matched.map(d => \`
          <div class="donor-card">
            <div>
              <div class="donor-header">
                <div>
                  <div class="donor-name">\${d.name}</div>
                  <div style="font-size:11px; color:#64748b;">\${d.profession || "রক্তদাতা"}</div>
                </div>
                <div class="donor-badge">\${d.blood_group}</div>
              </div>
              <div class="donor-detail">📞 <strong>\${d.phone}</strong></div>
              <div class="donor-detail">📍 \${d.address_present}</div>
              <div class="donor-detail">🗓️ শেষ রক্তদান: \${d.last_donated || "কখনো দেননি"}</div>
            </div>
            <div style="margin-top:8px; display:flex; gap:6px;">
              <a href="tel:\${d.phone}" class="btn btn-success" style="flex:1; justify-content:center; text-decoration:none;">📞 কল দিন</a>
              <a href="https://www.google.com/maps/search/\${encodeURIComponent(d.address_present)}+Bangladesh" target="_blank" class="btn btn-secondary" style="text-decoration:none;">ম্যাপ</a>
            </div>
          </div>
        \`).join("");
      }
    }

    function openGoogleMap() {
      const area = document.getElementById("areaInput").value.trim();
      if (area) window.open(\`https://www.google.com/maps/search/\${encodeURIComponent(area)}+Bangladesh\`, "_blank");
    }

    function openModal(id) {
      document.getElementById(id).classList.remove("hidden");
      if (id === "masterModal") renderMasterTable();
    }
    function closeModal(id) {
      document.getElementById(id).classList.add("hidden");
    }

    function handleRegistration(e) {
      e.preventDefault();
      const donor = {
        name: document.getElementById("regName").value,
        blood_group: document.getElementById("regBg").value,
        phone: document.getElementById("regPhone").value,
        address_present: document.getElementById("regPresent").value,
        address_permanent: document.getElementById("regPermanent").value,
        profession: document.getElementById("regProfession").value,
        last_donated: document.getElementById("regLastDonated").value,
        age_verified: document.getElementById("regAge").value,
        weight_verified: document.getElementById("regWeight").value,
        availability: document.getElementById("regAvail").value,
        medical_restriction: document.getElementById("regMed").value,
      };
      const v = validate_donor(donor);
      if (!v.valid) {
        alert(v.title + ": " + v.message);
        return;
      }
      const donors = getDonors();
      if (donors.some(d => d.phone === v.data.phone)) {
        alert("এই মোবাইল নম্বরটি ইতিমধ্যে নিবন্ধিত আছে।");
        return;
      }
      donors.unshift(v.data);
      saveDonors(donors);
      alert("নিবন্ধন সফল হয়েছে!");
      closeModal("registerModal");
      document.getElementById("regForm").reset();
      performSearch();
    }

    function lookupAccount() {
      const phone = normalize_text(document.getElementById("lookupPhone").value).replace(/[^0-9]/g, "");
      const donors = getDonors();
      const d = donors.find(x => x.phone === phone);
      if (!d) {
        alert("এই নম্বর দিয়ে কোনো অ্যাকাউন্ট পাওয়া যায়নি।");
        return;
      }
      document.getElementById("accOriginalPhone").value = d.phone;
      document.getElementById("accName").value = d.name;
      document.getElementById("accBg").value = d.blood_group;
      document.getElementById("accPhone").value = d.phone;
      document.getElementById("accPresent").value = d.address_present;
      document.getElementById("accPermanent").value = d.address_permanent;
      document.getElementById("accProfession").value = d.profession;
      document.getElementById("accLastDonated").value = d.last_donated || "";
      document.getElementById("accForm").style.display = "block";
    }

    function handleAccountUpdate(e) {
      e.preventDefault();
      const orig = document.getElementById("accOriginalPhone").value;
      const donor = {
        name: document.getElementById("accName").value,
        blood_group: document.getElementById("accBg").value,
        phone: document.getElementById("accPhone").value,
        address_present: document.getElementById("accPresent").value,
        address_permanent: document.getElementById("accPermanent").value,
        profession: document.getElementById("accProfession").value,
        last_donated: document.getElementById("accLastDonated").value,
        age_verified: "Yes",
        weight_verified: "Yes",
        availability: "OK",
        medical_restriction: "No",
      };
      const v = validate_donor(donor);
      if (!v.valid) {
        alert(v.title + ": " + v.message);
        return;
      }
      const donors = getDonors();
      const idx = donors.findIndex(x => x.phone === orig);
      if (idx === -1) { alert("অ্যাকাউন্ট পাওয়া যায়নি"); return; }
      donors[idx] = v.data;
      saveDonors(donors);
      alert("তথ্য আপডেট সফল হয়েছে!");
      closeModal("accountModal");
      performSearch();
    }

    function renderMasterTable() {
      const donors = getDonors();
      const tbody = document.getElementById("masterTbody");
      tbody.innerHTML = donors.map(d => \`
        <tr style="border-bottom:1px solid #f1f5f9;">
          <td style="padding:6px; font-weight:600;">\${d.name}</td>
          <td style="padding:6px; color:#e11d48; font-weight:700;">\${d.blood_group}</td>
          <td style="padding:6px; font-family:monospace;">\${d.phone}</td>
          <td style="padding:6px;">\${d.address_present}</td>
          <td style="padding:6px;">\${d.profession}</td>
        </tr>
      \`).join("");
    }

    window.onload = initUI;
  </script>
</body>
</html>`;
}
