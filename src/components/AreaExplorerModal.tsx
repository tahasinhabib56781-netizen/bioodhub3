import React, { useState } from "react";
import { BANGLADESH_AREAS_DATA } from "../data/bangladeshAreas";
import {
  get_area_catalog,
  normalize_text,
  _aliases,
  _contains_phrase,
  EXTRA_ALIASES,
} from "../utils/areaMap";
import { X, Globe2, Sparkles, MapPin, Search, Layers, FileCode } from "lucide-react";

interface AreaExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AreaExplorerModal: React.FC<AreaExplorerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [testAddress, setTestAddress] = useState("দক্ষিণ বুরুজ বাগান, শার্শা, যশোর");
  const [testSearchInput, setTestSearchInput] = useState("শার্শা");
  const [selectedDivisionIdx, setSelectedDivisionIdx] = useState(0);

  if (!isOpen) return null;

  const catalog = get_area_catalog();
  const matchedLocation = catalog.find_address_location(testAddress);
  const searchTokens = catalog.search_tokens(testSearchInput);
  const searchVariants = catalog.get_search_variants(testSearchInput);
  const normalizedTest = normalize_text(testSearchInput);

  const selectedDivision = BANGLADESH_AREAS_DATA[selectedDivisionIdx];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full p-6 shadow-2xl border border-slate-200 my-6 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">বাংলাদেশ এলাকা ও অ্যালগরিদম এক্সপ্লোরার</h3>
              <p className="text-xs text-slate-500">
                ৮ বিভাগ, ৬৪ জেলা ও ৪৯৫ উপজেলার ডাটাবেজ এবং লাইভ রেজল্যুশন টেস্ট
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Container */}
        <div className="flex-1 overflow-y-auto space-y-5 pr-1 text-xs">
          {/* Live Algorithm Tester */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Address Location Matcher */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 mb-2 font-bold text-slate-800">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>find_address_location() টেস্ট</span>
              </div>
              <p className="text-[11px] text-slate-500 mb-2">
                ঠিকানা থেকে জেলা ও উপজেলা চিনতে পারা ও canonical location বের করা
              </p>
              <input
                type="text"
                value={testAddress}
                onChange={(e) => setTestAddress(e.target.value)}
                placeholder="যেমন: দক্ষিণ বুরুজ বাগান, শার্শা, যশোর"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white mb-2 font-medium"
              />

              {matchedLocation ? (
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 space-y-1">
                  <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    ম্যাচ পাওয়া গেছে!
                  </div>
                  <div className="text-slate-700">
                    <strong>বিভাগ:</strong> {matchedLocation.division_bn} ({matchedLocation.division_en})
                  </div>
                  <div className="text-slate-700">
                    <strong>জেলা:</strong> {matchedLocation.district_bn} ({matchedLocation.district_en})
                  </div>
                  <div className="text-slate-700">
                    <strong>উপজেলা:</strong> {matchedLocation.upazila_bn} ({matchedLocation.upazila_en})
                  </div>
                  <div className="pt-1 font-mono text-[11px] text-emerald-800 break-all">
                    <strong>area_index:</strong> {matchedLocation.area_index}
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-rose-50 rounded-lg border border-rose-200 text-rose-700">
                  ⚠️ এই ঠিকানায় কোনো বৈধ জেলা ও উপজেলার মেলবন্ধন পাওয়া যায়নি।
                </div>
              )}
            </div>

            {/* 2. Search Tokens & Variants Generator */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 mb-2 font-bold text-slate-800">
                <Search className="w-4 h-4 text-indigo-500" />
                <span>search_tokens() & get_search_variants() টেস্ট</span>
              </div>
              <p className="text-[11px] text-slate-500 mb-2">
                যেকোনো বাংলা বা ইংরেজি নাম থেকে ডাটাবেজ সার্চ টোকেন তৈরি
              </p>
              <input
                type="text"
                value={testSearchInput}
                onChange={(e) => setTestSearchInput(e.target.value)}
                placeholder="যেমন: Sharsha, শার্শা, সিলেট..."
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white mb-2 font-medium"
              />

              <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200 space-y-2">
                <div>
                  <span className="font-bold text-indigo-900 block mb-1">
                    সার্চ টোকেন ({searchTokens.length}):
                  </span>
                  {searchTokens.length > 0 ? (
                    <div className="flex flex-wrap gap-1 font-mono text-[11px]">
                      {searchTokens.map((tok) => (
                        <span key={tok} className="px-2 py-0.5 rounded bg-indigo-200/70 text-indigo-900">
                          {tok}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-slate-500 italic">কোনো টোকেন তৈরি হয়নি</span>
                  )}
                </div>

                <div>
                  <span className="font-bold text-indigo-900 block mb-1">
                    সমতুল্য ভেরিয়েন্ট ({searchVariants.length}):
                  </span>
                  <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                    {searchVariants.map((v) => (
                      <span key={v} className="px-1.5 py-0.5 rounded bg-white border border-indigo-100 text-indigo-800">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Division and District Browser */}
          <div className="p-4 bg-white rounded-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2 font-bold text-slate-800">
                <Layers className="w-4 h-4 text-purple-600" />
                <span>বাংলাদেশ প্রশাসনিক এলাকা ডেটাসেট ব্রাউজার</span>
              </div>
              <span className="text-slate-500 text-[11px]">
                মোট ৮টি বিভাগ • ৬৪টি জেলা • ৪৯৫টি উপজেলা
              </span>
            </div>

            {/* Division Tabs */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {BANGLADESH_AREAS_DATA.map((div, index) => (
                <button
                  key={div.name}
                  onClick={() => setSelectedDivisionIdx(index)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    selectedDivisionIdx === index
                      ? "bg-purple-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-purple-50"
                  }`}
                >
                  {div.bn_name} ({div.name})
                </button>
              ))}
            </div>

            {/* District Grid of Selected Division */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {selectedDivision.districts.map((dist) => (
                <div key={dist.name} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900">
                      📍 জেলা: {dist.bn_name} ({dist.name})
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-semibold">
                      {dist.upazilas.length}টি উপজেলা
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {dist.upazilas.map((upz) => (
                      <span
                        key={upz.name}
                        className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 text-[11px]"
                      >
                        {upz.bn_name} <span className="text-slate-400">({upz.name})</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
