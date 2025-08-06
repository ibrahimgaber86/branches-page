"use client";
import Image from "next/image";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

interface Pharmacy {
  branch: string;
  city: string;
  district: string;
  street: string;
  phone: string;
  phoneDisplay: string;
  map: string;
}

interface City {
  name: string;
  districts: District[];
}

interface District {
  name: string;
  pharmacies: Pharmacy[];
}

const pharmaciesData: Pharmacy[] = [
  {
    branch: "صيدلية أوشن 34 الأرطاوية",
    city: "الأرطاوية",
    district: "الخليج",
    street: "الملك عبدالعزيز ال سعود",
    phone: "+966583065675",
    phoneDisplay: "0583065675",
    map: "https://www.google.com/maps/place/26%C2%B030'37.9%22N+45%C2%B020'58.3%22E/@26.510543,45.3488565,20z/data=!4m4!3m3!8m2!3d26.5105278!4d45.3495278?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 42 البر",
    city: "الجلة",
    district: "الجلة الجنوبي",
    street: "طريق مكة",
    phone: "+966599087156",
    phoneDisplay: "0599087156",
    map: "https://www.google.com/maps/place/24%C2%B020'26.7%22N+45%C2%B048'27.4%22E/@24.3407523,45.806119,18z/data=!4m4!3m3!8m2!3d24.34075!4d45.8076111?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 52 لمسات",
    city: "الجلة",
    district: "الجلة الجنوبي",
    street: "طريق مكة",
    phone: "+966543789338",
    phoneDisplay: "0543789338",
    map: "https://www.google.com/maps/place/24%C2%B020'29.8%22N+45%C2%B048'26.3%22E/@24.3416111,45.8066619,19z/data=!4m4!3m3!8m2!3d24.3416111!4d45.8073056?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 5 الدوادمي",
    city: "الدوادمي",
    district: "القدس",
    street: "الملك عبدالعزيز",
    phone: "+966582753193",
    phoneDisplay: "0582753193",
    map: "https://www.google.com/maps/place/24%C2%B030'29.1%22N+44%C2%B023'48.4%22E/@24.5080833,44.3967778,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5080833!4d44.3967778?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 17 الخالدية",
    city: "الدوادمي",
    district: "الخالدية",
    street: "الملك عبد الله",
    phone: "+966599038839",
    phoneDisplay: "0599038839",
    map: "https://www.google.com/maps/place/24%C2%B030'54.3%22N+44%C2%B022'17.3%22E/@24.5150829,44.3689049,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.515078!4d44.3714798?entry=tts",
  },
  {
    branch: "صيدلية أوشن 19 سعود",
    city: "الدوادمي",
    district: "الحرمين",
    street: "الملك سعود",
    phone: "+966599037023",
    phoneDisplay: "0599037023",
    map: "https://www.google.com/maps/place/24%C2%B031'04.7%22N+44%C2%B024'22.5%22E/@24.5179722,44.40625,19z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5179722!4d44.40625?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 1 البركة",
    city: "الرياض",
    district: "السويدي",
    street: "البلد الأمين",
    phone: "+966582763186",
    phoneDisplay: "0582763186",
    map: "https://www.google.com/maps/place/24%C2%B035'33.0%22N+46%C2%B039'55.9%22E/@24.5925,46.6655278,19z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5925!4d46.6655278?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 2 بلال",
    city: "الرياض",
    district: "طويق",
    street: "بلال بن رباح",
    phone: "+966582748679",
    phoneDisplay: "0582748679",
    map: "https://www.google.com/maps/place/24%C2%B034'54.6%22N+46%C2%B031'33.8%22E/@24.5818422,46.5234703,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5818373!4d46.5260452?entry=tts",
  },
  {
    branch: "صيدلية أوشن 3 الياقوت",
    city: "الرياض",
    district: "المنصورية",
    street: "العزيزية الفرعي",
    phone: "+966582760317",
    phoneDisplay: "0582760317",
    map: "https://www.google.com/maps/place/24%C2%B033'14.8%22N+46%C2%B047'46.2%22E/@24.5541111,46.7961667,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5541111!4d46.7961667?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 4 القصر",
    city: "الرياض",
    district: "السويدي",
    street: "السويدي العام",
    phone: "+966582756191",
    phoneDisplay: "0582756191",
    map: "https://www.google.com/maps/place/24%C2%B035'57.4%22N+46%C2%B041'36.5%22E/@24.5992778,46.6934722,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5992778!4d46.6934722?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 6 تيماء",
    city: "الرياض",
    district: "الدار البيضاء",
    street: "تيماء",
    phone: "+966582756764",
    phoneDisplay: "0582756764",
    map: "https://www.google.com/maps/place/24%C2%B033'22.4%22N+46%C2%B047'00.9%22E/@24.5562222,46.7835833,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.5562222!4d46.7835833?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    branch: "صيدلية أوشن 9 الصديق",
    city: "الرياض",
    district: "الحائر",
    street: "الحائر",
    phone: "+966582757387",
    phoneDisplay: "0582757387",
    map: "https://www.google.com/maps/place/24%C2%B024'04.6%22N+46%C2%B050'11.1%22E/@24.4012783,46.8338526,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.4012734!4d46.8364275?entry=tts",
  },
  {
    branch: "صيدلية أوشن 10 الحاير",
    city: "الرياض",
    district: "الحائر",
    street: "يحي بن مسعود",
    phone: "+966582757682",
    phoneDisplay: "0582757682",
    map: "https://maps.app.goo.gl/z35cv9VSBp1pspnt7",
  },
  {
    branch: "صيدلية أوشن 11 الوفاء",
    city: "الرياض",
    district: "الحائر",
    street: "الوفاء",
    phone: "+966582757886",
    phoneDisplay: "0582757886",
    map: "https://maps.app.goo.gl/Si9J9tyEjsoJdh7T7",
  },
  {
    branch: "صيدلية أوشن 14 حائل",
    city: "الرياض",
    district: "الحائر",
    street: "حائل",
    phone: "+966582753316",
    phoneDisplay: "0582753316",
    map: "https://maps.app.goo.gl/7Ed3TrPjRFT4yqZ36",
  },
  {
    branch: "صيدلية أوشن 16 بدر",
    city: "الرياض",
    district: "بدر",
    street: "بدر",
    phone: "+966582753781",
    phoneDisplay: "0582753781",
    map: "https://maps.app.goo.gl/eyohQ9y2xiyJBrPx5",
  },
  {
    branch: "صيدلية أوشن 24 عتيقة",
    city: "الرياض",
    district: "عتيقة",
    street: "طريق المدينة المنورة",
    phone: "+966582754316",
    phoneDisplay: "0582754316",
    map: "https://maps.app.goo.gl/1FbZ9ka2RH5QnBys9",
  },
  {
    branch: "صيدلية أوشن 32 المنصورة",
    city: "الرياض",
    district: "المنصورة",
    street: "محمود الغزنوي",
    phone: "+966582762189",
    phoneDisplay: "0582762189",
    map: "https://maps.app.goo.gl/52S6SGCmbkqshxuU8",
  },
  {
    branch: "صيدلية أوشن 20 الروضة",
    city: "الرياض",
    district: "الروضة",
    street: "الحسن بن علي",
    phone: "+966582763732",
    phoneDisplay: "0582763732",
    map: "https://maps.app.goo.gl/zpZouAkbXaHpEAEk8",
  },
  {
    branch: "صيدلية أوشن 23 النهضة",
    city: "الرياض",
    district: "النهضة",
    street: "ام العرب",
    phone: "+966582764178",
    phoneDisplay: "0582764178",
    map: "https://maps.app.goo.gl/owKnN84d8grUVGvu9",
  },
  {
    branch: "صيدلية أوشن 26 الجنادرية",
    city: "الرياض",
    district: "الجنادرية",
    street: "الأمير سعود الفيصل",
    phone: "+966582759936",
    phoneDisplay: "0582759936",
    map: "https://maps.app.goo.gl/CxtXsb6nkq9oyxap8",
  },
  {
    branch: "صيدلية أوشن 29 القرينة",
    city: "الرياض",
    district: "القرينة",
    street: "الملك عبد الله",
    phone: "+966582764635",
    phoneDisplay: "0582764635",
    map: "https://maps.app.goo.gl/2rGEXm3QVGcTUt6b6",
  },
  {
    branch: "صيدلية أوشن 33 الشفا",
    city: "الرياض",
    district: "الشفا",
    street: "الشفا",
    phone: "+966582764739",
    phoneDisplay: "0582764739",
    map: "https://maps.app.goo.gl/otjvhTwV7g7LWsks7",
  },
  {
    branch: "صيدلية أوشن 35 عرقة",
    city: "الرياض",
    district: "عرقة",
    street: "الطريق الدائري الجنوبي",
    phone: "+966582764979",
    phoneDisplay: "0582764979",
    map: "https://maps.app.goo.gl/ATXHqwQGEvJd1UPu6",
  },
  {
    branch: "صيدلية أوشن 37 الشارع الثاني",
    city: "الرياض",
    district: "الصحافة",
    street: "الدائري الشمالي",
    phone: "+966582765210",
    phoneDisplay: "0582765210",
    map: "https://maps.app.goo.gl/dTwQxZ7K2mF6b1bC6",
  },
];

// Group pharmacies by city and district
const cities: City[] = Array.from(
  new Set(pharmaciesData.map((p) => p.city))
).map((cityName) => ({
  name: cityName,
  districts: Array.from(
    new Set(
      pharmaciesData.filter((p) => p.city === cityName).map((p) => p.district)
    )
  ).map((districtName) => ({
    name: districtName,
    pharmacies: pharmaciesData.filter(
      (p) => p.city === cityName && p.district === districtName
    ),
  })),
}));

export default function BranchesPage() {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(
    null
  );

  // Get districts for selected city
  const availableDistricts = selectedCity
    ? cities.find((city) => city.name === selectedCity)?.districts || []
    : [];

  // Get pharmacies for selected district
  const availablePharmacies = selectedDistrict
    ? availableDistricts.find((district) => district.name === selectedDistrict)
        ?.pharmacies || []
    : [];

  // Handle city change
  const handleCityChange = (cityName: string) => {
    setSelectedCity(cityName);
    setSelectedDistrict("");
    setSelectedPharmacy(null);
  };

  // Handle district change
  const handleDistrictChange = (districtName: string) => {
    setSelectedDistrict(districtName);
    const district = availableDistricts.find((d) => d.name === districtName);
    if (district && district.pharmacies.length > 0) {
      setSelectedPharmacy(district.pharmacies[0]);
    } else {
      setSelectedPharmacy(null);
    }
  };

  // Handle pharmacy change
  const handlePharmacyChange = (pharmacyBranch: string) => {
    const pharmacy = availablePharmacies.find(
      (p) => p.branch === pharmacyBranch
    );
    setSelectedPharmacy(pharmacy || null);
  };

  // Handle sharing pharmacy location
  const handleShareLocation = async (pharmacy: Pharmacy) => {
    const shareData = {
      title: pharmacy.branch,
      text: `موقع ${pharmacy.branch} - ${pharmacy.street}, ${pharmacy.district}, ${pharmacy.city}`,
      url: pharmacy.map,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(pharmacy.map);
        alert("تم نسخ رابط الموقع إلى الحافظة");
      }
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = pharmacy.map;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      alert("تم نسخ رابط الموقع إلى الحافظة");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" dir="rtl">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                فروع صيدليات أوشن
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                اعثر على أقرب صيدلية إليك
              </p>
            </div>
            <div className="text-right felx-col justify-center items-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                إجمالي الفروع
              </p>
              <p className="text-2xl font-bold text-center text-primary dark:text-primary">
                {pharmaciesData.length}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* City, District and Pharmacy Selection */}
        <div className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                اختر المدينة
              </label>
              <Select value={selectedCity} onValueChange={handleCityChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر مدينة..." />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city.name} value={city.name}>
                      {city.name} (
                      {city.districts.reduce(
                        (acc, d) => acc + d.pharmacies.length,
                        0
                      )}{" "}
                      فرع)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                اختر الحي
              </label>
              <Select
                value={selectedDistrict}
                onValueChange={handleDistrictChange}
                disabled={!selectedCity}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر حي..." />
                </SelectTrigger>
                <SelectContent>
                  {availableDistricts.map((district) => (
                    <SelectItem key={district.name} value={district.name}>
                      {district.name} ({district.pharmacies.length} فرع)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                اختر الفرع
              </label>
              <Select
                value={selectedPharmacy?.branch || ""}
                onValueChange={handlePharmacyChange}
                disabled={!selectedDistrict}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر فرع..." />
                </SelectTrigger>
                <SelectContent>
                  {availablePharmacies.map((pharmacy) => (
                    <SelectItem key={pharmacy.branch} value={pharmacy.branch}>
                      {pharmacy.branch}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        {selectedPharmacy ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Map */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  خريطة الموقع
                </h2>
              </div>
              <div className="h-96 relative">
                <iframe
                  src={selectedPharmacy.map}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`خريطة موقع ${selectedPharmacy.branch}`}
                  className="rounded-none"
                ></iframe>
              </div>

              {/* Map Footer */}
              <div className="p-4 bg-gray-50 dark:bg-gray-750">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => window.open(selectedPharmacy.map, "_blank")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    الحصول على الاتجاهات
                  </button>
                  <button
                    onClick={() => window.open(selectedPharmacy.map, "_blank")}
                    className="text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80 text-sm font-medium"
                  >
                    عرض في خرائط جوجل
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column - Pharmacy Details */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Status Badge */}
              <div className="relative">
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    مفتوح
                  </span>
                </div>

                {/* Pharmacy Image */}
                <div className="h-48 bg-gradient-to-r from-blue-500 to-teal-500 flex items-center justify-center">
                  <div className="text-white text-center">
                    <svg
                      className="w-16 h-16 mx-auto mb-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21,9V7l-3-2c-1.1,0-2,0.9-2,2v2H8V7c0-1.1-0.9-2-2-2L3,7v2H1v6c0,1.1,0.9,2,2,2h18c1.1,0,2-0.9,2-2V9H21z M11,15H9v-2H7v2H5v-2h2V11h2v2h2V15z M19,13h-2v2h-2v-2h2v-2h2V13z" />
                    </svg>
                    <p className="font-semibold">صيدلية أوشن</p>
                  </div>
                </div>
              </div>

              {/* Pharmacy Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {selectedPharmacy.branch}
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 mt-1 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        العنوان
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {selectedPharmacy.street}, {selectedPharmacy.district},{" "}
                        {selectedPharmacy.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        رقم الهاتف
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {selectedPharmacy.phoneDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        المدينة
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {selectedPharmacy.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        الحي
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {selectedPharmacy.district}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  <button
                    onClick={() =>
                      window.open(`tel:${selectedPharmacy.phone}`, "_self")
                    }
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    اتصل بالصيدلية
                  </button>
                  <Link href={selectedPharmacy.map} target="_blank">
                    <button
                      onClick={() =>
                        window.open(selectedPharmacy.map, "_blank")
                      }
                      className="w-full border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium py-3 px-4 rounded-lg transition-colors"
                    >
                      عرض على الخريطة
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
            <svg
              className="w-16 h-16 mx-auto text-gray-400 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              اختر صيدلية
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              اختر المدينة والحي والفرع من القوائم المنسدلة أعلاه لعرض تفاصيل
              الموقع والخريطة.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
