import { useParams } from "react-router";
import Layout from "@/react-app/components/Layout";
import {
    Pill,
    Info,
    CheckCircle2,
    FileText,
    FlaskConical
} from "lucide-react";

// This is a mockup of data that would eventually come from a centralized store or CMS
const detailsData: Record<string, any> = {
    "apis": {
        title: "Active Pharmaceutical Ingredients (APIs)",
        description: "Our API portfolio comprises 100+ high-quality compounds manufactured under stringent GMP standards. We support global generic companies with reliable, regulatory-compliant APIs, aligned with all major pharmacopoeias—enabling seamless export of finished dosage formulations.",
        icon: Pill,
        heroImage: "/assets/images/products/api_custom_upload.jpg",
        bgImage: "/assets/images/products/api_custom_upload.jpg",
        features: [],
        sections: [
            {
                title: "API Products Catalog",
                type: "table",
                image: "/assets/images/products/apis_capsules.jpg",
                columns: 3,
                items: [
                    "Alogliptin", "Azithromycin", "Bilastine",
                    "Ciprofloxacin", "Clopidogrel Hydrogen Sulfate Ph. Eur.", "Cetirizine Dihydrochloride",
                    "Folic Acid", "Fexofenadine Hcl Ph.Eur.", "Fluconazole",
                    "Flurbiprofen EP", "Gliclazide", "Hydroxy Chloroquine",
                    "Telmisartan", "Irbesartan Usp Form A", "Itraconazole",
                    "Losartan Potassium", "Mirabegron", "Nimodipine",
                    "Paracetamol", "Pregabalin", "Sucralfate",
                    "Valsartan", "Iron Dextran", "Ferumoxytol",
                    "Ferric Carboxymaltose", "Iron Sorbitol", "Iron Sucrose",
                    "Alpha-Ketoanalogue to Leucine Calcium – Salt", "Alpha-Ketoanalogue to Isoleucine Calcium – Salt", "Alpha-Ketoanalogue to Valine Calcium – Salt",
                    "Alpha-Ketoanalogue to Phenylalanine Calcium – Salt", "Alpha-Ketoanalogue to Methionine Calcium – Salt", "Abaloparatide",
                    "Permethrin", "Acitretin", "Phytonadione (Vitamin K1)",
                    "Alpha Lipoic Acid (ALA)", "Aminocaproic Acid", "Favipiravir",
                    "Febuxostat (All Forms)", "Plecanatide", "Plerixafor",
                    "Ethylamine (Ethylamine Base)", "Lapatinib Ditosylate IH Apixaban", "Tolvaptan API",
                    "Lifitegrast API", "Atorvastatin API", "Avanafil API",
                    "Sildenafil Citrate USP", "Liquid Bromine", "Sucrose BP",
                    "Minoxidil USP", "Sodium Benzoate USP", "Sodium Glycerophosphate EP",
                    "Dexamethasone Sodium Phosphate – BP",
                    "Abaloparatide", "Ethiodized Oil", "Permethrin",
                    "Acitretin", "Ethylamine base", "Phytonadione",
                    "Acotiamide Hydrochloride", "Etodolac", "Pidotimod",
                    "Acrivastine", "Etoricoxib", "Pimavanserin Tartrate",
                    "Adapalene", "Exemestane", "Pirfenidone",
                    "Agomelatine", "Ezetimibe", "Pitavastatin Calcium",
                    "Allopurinol", "Famotidine", "Pitavastatin Intermediate",
                    "Alosetron Hydrochloride", "Faropenem Sodium", "Pitolisant HCl‑Premix",
                    "Alpha Lipoic Acid", "Favipiravir", "Plecanatide",
                    "Aminocaproic acid", "Febuxostat (All Forms)", "Plerixafor",
                    "Amiodarone HCl", "Fenfluramine Hcl", "Posaconazole",
                    "Amlodipine Besylate", "Fenoprofen Calcium", "Potassium Phosphate Dibasic",
                    "Amorolfine Hcl", "Fenticonazole Nitrate", "Potassium Phosphate Monobasic",
                    "Anagrelide HCl", "Ferric carboxymaltose", "Prasugrel Base",
                    "Antazoline (Hydrochloride & Phosphate)", "Ferric citrate", "Prasugrel HCl",
                    "Apalutamide", "Ferric derisomaltose", "Primidone",
                    "Apixaban", "Ferric Maltol", "Procainamide Hcl",
                    "Apomorphine Hcl", "Ferumoxytol", "Prochlorperazine Edisylate",
                    "Apremilast", "Fesoterodine Fumarate", "Prochlorperazine Maleate",
                    "Aprepitant", "Fexuprazan", "Promethazine HCl",
                    "Arformoterol Tartrate", "Fezolinetant", "Propranolol",
                    "Aripiprazole", "Fimasartan Potassium Trihydrate", "Prucalopride Succinate",
                    "Asciminib Hcl", "Finerenone", "Psilocybin",
                    "Atenolol", "Fingolimod HCl", "Pthaloyl amlodipine",
                    "Atomoxetine", "Flecainide Acetate", "Pyridostigmine Br",
                    "Atomoxetine HCl", "Fluorescein Sodium", "Quetiapine Fumarate",
                    "Atorvastatin Ca Trihydrate", "Fluphenazine Hcl", "Rabeprazole (Sodium)",
                    "Atorvastatin Protected Diol", "Fluvoxamine maleate", "Raloxifene",
                    "Atovaquone", "Fosaprepitant Dimeglumine", "Ramelteon",
                    "Avacopan", "Fosaprepitant Meglumine", "Ranolazine",
                    "Avatrombopag Maleate", "Fosfestrol Sodium", "Rasagiline Mesylate",
                    "Aviptadil", "Fosravuconazole", "Rasagiline Tartrate",
                    "Azathioprine", "Frovatriptan Succinate Monohydrate", "Regadenoson",
                    "Azelaic Acid", "Furosemide", "Relugolix",
                    "Azelastine HCl", "Gabapentin Enacarbil", "Resmetirom",
                    "Azilsartan Medoxomil Potassium", "Gadobenate Dimeglumine (BOPTA)", "Ribavirin",
                    "Baloxavir Marboxil", "Gadobutrol", "Ribociclib",
                    "Belinostat", "Gadopentetate Dimeglumine", "Riluzole",
                    "Belumosudil Mesylate", "Gadopiclenol/Pyclen", "Rimegepant",
                    "Bempedoic acid", "Gadoterate Meglumine", "Risdiplam",
                    "Benazepril HCl", "Gadoteridol", "Risperidone",
                    "Bendamustine Monohydrate", "Glimepiride", "Rivaroxaban",
                    "Benserazide Hcl", "Glycerol Phenyl butyrate", "Rivastigmine Base",
                    "Benvitimod (Tapinarof)", "Glycopyrrolate", "Rizatriptan Benzoate",
                    "Benzoyl Peroxide", "Hydralazine", "Roflumilast",
                    "Bepotastine Besilate", "Hydroxychloroquine Sulfate", "Ropinirole HCl",
                    "Besifloxacin Hydrochloride", "Icatibant Acetate", "Rosuvastatin Calcium",
                    "Betaxolol Hydrochloride", "Ilaprazole", "Rufinamide",
                    "Bortezomib", "Imeglimin Hydrochloride", "Rupatadine Fumarate",
                    "Bosentan Monohydrate", "Imiquimod", "Ruxolitinib Phosphate",
                    "Brexpiprazole", "Indacetrol Maleate", "Safinamide Mesylate",
                    "Brimonidine Tartrate", "Indapamide", "Salcaprozate Sodium",
                    "Brinzolamide", "Indocyanine Green", "Sapropterin DiHCl",
                    "Brivaracetam", "Iodixanol", "Saxagliptin Hydrochloride",
                    "Bromfenac Sodium", "Iohexol", "Saxagliptin Monohydrate",
                    "Bupivacaine", "Iopamidol", "SBECD",
                    "Bupropion HCl", "Iopromide", "Selenious Acid",
                    "Buspirone", "Ipragliflozin - L - Proline", "Selexipag",
                    "Butenafine HCl", "Isavuconazonium sulphate", "Selumetinib",
                    "Cabozantinib S-malate", "Isoproterenol Hcl", "Semaglutide",
                    "Calcium Gluconate", "Isosulfan Blue", "Sertaconazole Nitrate",
                    "Calcobutrol", "Isotretinoin", "Sertraline Hcl",
                    "Calteridol", "Ivabradine Hydrochloride", "Sildenafil Citrate",
                    "Canagliflozin hemihydrate", "Ivacaftor", "Silodosin ( forms)",
                    "Cannabidiol", "Labetalol HCl", "Sincalide",
                    "Carfilzomib", "Lacosamide", "Siponimod",
                    "Cariprazine Hcl", "Lamotrigine", "Sitagliptin Hcl/Phosphate Monohydrate",
                    "Carvedilol", "Lanreotide Acetate", "Sodium Acetate",
                    "Cenobamate", "Lansoprazole", "Sodium bicarbonate",
                    "Centanafadine", "Lasmiditan", "Sodium Nitroprusside",
                    "Cetrorelix", "Lenalidomide", "Sodium Phosphate Dibasic",
                    "Chlorambucil", "Lercanidipine Hydrochlride", "Sodium Phosphate Monobasic",
                    "Chlorpromazine Hcl", "Letermovir", "Sodium Picosulfate",
                    "Chlorthalidone", "Letrozole", "Sodium Taurursodiol",
                    "Chlorzoxazone", "Levetiracetam", "Sodium Thiosulfate",
                    "Cilazapril", "Levocetirizine Dihydrochloride", "Solifenacin Succinate",
                    "Cilostazol", "Levodopa", "Solriamfetol",
                    "Cinacalcet", "Levofloxacin Hemihydrate", "Stiripentol",
                    "Cinacalcet hydrochloride", "Levothyroxine Sodium", "Succinylcholine Chloride",
                    "Cinitapride Hydrogen Tartrate", "L‑Glutamine", "Sucroferric oxyhydroxide",
                    "Cisatracurium Besylate", "Lifitegrast", "Sugammadex Sodium",
                    "Cladribine", "Linaclotide", "Suvorexant",
                    "Cladribine‑HPBCD", "Linagliptin", "Tadalafil",
                    "Clindamycin Phosphate", "Liothyronine Sodium", "Tafamidis meglumine",
                    "Clofarabine", "Lithium Carbonate", "Tamsulosin Hydrochloride",
                    "Clomipramine Hcl", "lmatinib Mesylate", "Tapinarof",
                    "Clopidogrel Besylate", "Lobeglitazone", "Taurolidine",
                    "Clopidogrel Bisulphate (Form I & II)", "Lomitapide Mesylate", "Tavaborole",
                    "Clozapine", "Loratadine", "Tedizolid Phosphate",
                    "Colestipol", "Lornoxicam", "Tegaserod Maleate",
                    "Colistimethate sodium", "Loxoprofen Sodium", "Tegoprazan",
                    "Crisaborole", "Lumateperone Tosylate", "Temozolamide",
                    "Cupric Sulfate", "Lurasidone Hydrochloride", "Teneligliptin Hydrobromide Hydrate",
                    "Cyclen", "Macitentan", "Teneligliptin",
                    "Cysteamine Bitartrate", "Manganese Sulfate", "Terazosin Hcl",
                    "Dabigatran Etexilate Mesylate", "Melatonin", "Terbinafine HCl",
                    "Dantrolene Sodium", "Meloxicam", "Teriflunomide",
                    "Dapagliflozin (Propanediol Monohydrate, Amorphous, Citrate)", "Melphalan Hcl", "THC/Tetrahydrocannabinol",
                    "Dapagliflozin Amorphous", "Memantine HCl", "Thiamine Hcl",
                    "Daprodustat", "Mesalamine / Mesalazine", "Ticagrelor",
                    "Darunavir/Darunavir Ethanolate", "Metaxalone", "Tiopronin",
                    "Decapeptide", "Methazolamide", "Tipiracil Hcl",
                    "Decitabine", "Metolazone", "Tirzepatide",
                    "Deferasirox", "Metoprolol Succinate", "Tivozanib HCl monohydrate",
                    "Deoxycholic Acid", "Metyrosine", "Tizanidine HCI",
                    "Desloratadine", "Mexiletine Hcl", "Tofacitinib Citrate",
                    "Desvenlafaxine Succinate", "Migalastat Hydrochloride", "Tolvaptan",
                    "Deucravacitinib", "Milnacipran HCl", "Topiramate",
                    "Dexketoprofen Trometamol", "Miltefosine", "Tramadol HCl",
                    "Dexlansoprazole (Sesquihydrate & Amorphous)", "Mitapivat Sulfate", "Trandolapril",
                    "Dexrabeprazole Sodium", "Moexipril HCl", "Trazodone HCl",
                    "Diatrizoate Meglumine", "Molnupiravir", "Tretinoin",
                    "Diatrizoate Sodium", "Montelukast Sodium", "Triclabendazole",
                    "Diazoxide", "Moxifloxacin Hcl MH", "Trientine Hcl",
                    "Dichlorphenamide", "Nadolol", "Trientine Tetra Hcl",
                    "Dicycloverine/Dicyclomine Hydrochloride", "Naphazoline Hcl", "Trifluridine",
                    "Dimethyl Fumarate", "Nateglinide", "Trofinetide",
                    "Dimetindene Maleate", "Nelarabine", "Trospium Cl",
                    "Dipyridamole", "Neostigmine Methylsulfate", "Upadacitinib Tartrate",
                    "Diroximel Fumarate", "Nicardipine", "Urapidil Hcl",
                    "Docosanol", "Nilutamide", "Valacyclovir",
                    "Dofetilide", "Nintedanib Esylate", "Velpatasvir",
                    "Donepezil HCl", "Niraparib", "Venlafaxine HCl",
                    "Dorzolamide Hydrochloride", "Nirmatrelvir", "Verapamil",
                    "Doxylamine Succinate", "Nitazoxanide", "Vibegron",
                    "D‑Penicillamine", "Nitisinone", "Vigabatrin",
                    "Duloxetine Hcl", "Norepinephrine Bitartrate", "Vilanterol Trifenatate",
                    "Edaravone", "Nortriptyline", "Vilazodone HCl",
                    "Edoxaban Tosylate Monohydrate", "Obeticholic acid", "Vildagliptin",
                    "Efinaconazole", "Olaparib", "Viloxazine Hcl",
                    "Elacestrant", "Olmesartan Medoxomil", "Vismodegib",
                    "Elagolix Sodium", "Olopatadine Hydrochloride", "Voclosporin",
                    "Eliglustat Tartrate Premix", "Omeprazole (Manesium & Sodium)", "Vonoprazan Fumarate",
                    "Elobixibat Hydrate", "Ondansetron", "Voriconazole",
                    "Eltrombopag Olamine", "Oseltamivir Phosphate", "Vortioxetine HBr Crystalline",
                    "Empagliflozin Amorphous", "Otilonium Bromide", "Vortioxetine Hydrobromide",
                    "Entecavir", "Oxcarbazepine", "Voxelotor",
                    "Enzalutamide", "Oxiconazole Nitrate", "Warfarin Sodium (Crystalline Clatharate)",
                    "Epalrestat", "Ozenoxacin", "Zanubrutinib",
                    "Ertugliflozin‑L‑Pyroglutamic acid", "Palbociclib", "Zileuton",
                    "Erythromycin Lactobionate", "Pantoprazole (Magnesium, Sodium, Sesquihydrate)", "Zinc Sulfate",
                    "Esomeprazole (Sodium, Magnesium Dihydrate and Trihydrate)", "Paroxetine HCl Hemihydrate", "Ziprasidone HCl Monohydrate",
                    "Eszopiclone", "Patiromer Calcium", "Zofenopril Calcium",
                    "Etelcalcetide", "Pentetic acid", "Zolmitriptan",
                    "Ethacrynate Sodium", "Perindopril Arginine", "Zolpidem Tartrate",
                    "Ethacrynic acid", "Perindopril Erbumine", "Zonisamide"
                ]
            }
        ]
    },
    "intermediates": {
        title: "Intermediates",
        description: "Pharmaceutical intermediates are the building blocks of APIs. We offer a range of Key Starting Materials (KSMs) and high-quality intermediates to support your therapeutic production.",
        icon: FlaskConical,
        heroImage: "/assets/images/products/intermediates_hero.jpg",
        features: [],
        sections: [
            {
                title: "Building Blocks for APIs",
                image: "/assets/images/products/intermediates_blocks_v2.png",
                content: "Key Starting Material (KSM) can be any pharmaceutical raw material, API, or an intermediate solely used for the production of API. It contributes to the structure of the API. The chemical properties and structure of a KSM are defined. Pharmaceutical intermediates are the intermediate compounds necessary in API production, referred to as the building blocks of APIs. As the production progresses, they get released as by-products, which serves as the precursor to other APIs. Unlike APIs, intermediates may not have therapeutic effects and can be toxic. The refinement process converts intermediates to API by changing the molecular structures in each step."
            },
            {
                title: "Our Range of Products",
                image: "/assets/images/products/intermediates_range.jpg",
                content: "The supply of varieties of KSMs and intermediates by our sources is as per the current market demand. We offer a range of KSMs and intermediates that can play a major part in your therapeutic production. Check our list of intermediates and contact us with your requirements."
            }
        ]
    },
    "finished-formulations": {
        title: "Finished Formulations",
        description: "Redefining Pharmaceutical Partnerships. High-precision injectable solutions, engineered for quality, scalability, and global market success.",
        icon: Pill,
        heroImage: "/assets/images/products/finished_formulations_final.jpg",
        features: [],
        bgImage: "/assets/images/products/finished_formulations_final.jpg",
        sections: [
            {
                title: "Empowering Your Brand with World-Class Pharmaceutical Manufacturing",
                image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=2070&auto=format&fit=crop",
                content: "End-to-end third-party manufacturing solutions for finished formulations and injectables—delivered through globally compliant facilities, enabling seamless brand building across regulated and emerging markets."
            },
            {
                title: "The Final Product",
                image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop",
                content: "Finished Formulations are the final therapeutic product, consisting of a combination of API and other inactive ingredients. They are complete products that satisfy all the necessary regulations, and are available for consumption and sale."
            },
        ]
    },
    "pellets": {
        title: "Pellets",
        description: "Pellets facilitate fast dissolution and immediate yet sustained release of active ingredients. We offer a great range of pharmaceutical pellets to our clients.",
        icon: Pill,
        heroImage: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=2070&auto=format&fit=crop",
        features: [],
        sections: [
            {
                title: "A complete medication",
                image: "/assets/images/products/pellets_medication.jpg",
                content: "Pellets are made by aggregating fine powder or granules into free-flowing spherical particles used in tablets or capsules. They facilitate fast dissolution which is conventional for oral intake of medicines. The release of active ingredients from pellets is immediate and sustaining, ensuring its safety, and having fewer side effects. Additionally, pellets also mask the bitter taste of unappetizing medicines."
            },
            {
                title: "Our Range of Products",
                image: "https://images.unsplash.com/photo-1547489432-cf93fa6c71ee?q=80&w=2070&auto=format&fit=crop",
                content: "We have a great range of pellets to offer our clients. Constantly we research innovations in pelletization and upcoming pellets and contact the suppliers. Do have a look at the pellets we provide and reach us with your requirements."
            }
        ]
    },
    "fine-chemicals": {
        title: "Fine Chemicals",
        description: "Fine chemicals such as biocides, additives, and peptides serve as the essential building blocks for many pharmaceutical products, manufactured with the highest purity standards.",
        icon: FlaskConical,
        heroImage: "/assets/images/products/fine_chemicals_hero.jpg",
        features: [],
        sections: [
            {
                title: "Adds potentiality to Pharma Products",
                image: "/assets/images/products/fine_chemicals_section.jpg",
                content: "Fine chemicals such as biocides, additives, and peptides consist of pure and single chemical entities produced through many complicated steps, including synthesis, extraction, and hydrolysis. Their production is in small quantities with complex chemistry, resulting in high market prices. It serves as the building block for many pharma products."
            },
            {
                title: "Our Range of Products",
                image: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?q=80&w=2070&auto=format&fit=crop",
                content: "We offer a variety of fine chemicals produced through biotechnological or step-batch chemical processes. Constantly, we look for innovations and strive to make them available for our clients. Check out our available fine chemicals and contact us with your requirements."
            }
        ]
    },
    "impurities": {
        title: "Impurities",
        description: "Impurities reduce efficiency and affect the safety of pharma products. We provide comprehensive impurity profiling and sourcing for enantiomers, organic, and inorganic impurities.",
        icon: FlaskConical,
        heroImage: "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?q=80&w=2025&auto=format&fit=crop",
        features: [],
        sections: [
            {
                title: "The undesirable entity",
                image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=2087&auto=format&fit=crop",
                content: "Impurities in a therapeutic product are compounds that do not define their chemical significance. They are unwanted, so removal is necessary to achieve the desired product. Usually, impurities arise during manufacturing processes, degradation during storage conditions, contamination, etc. Impurities reduce efficiency and affect the safety of pharma products. Hence, to ensure efficient and safe medical products impurity profiling is conducted to detect and address the impurities."
            },
            {
                title: "Our Range of Products",
                image: "/assets/images/products/impurities_range_ai.png",
                content: "We continuously research upcoming and in-demand impurities and list them down for our clients. Our sources are trusted, and the products are certified. Please check our available impurities and contact us with your requirements."
            }
        ]
    },
    "nutraceuticals": {
        title: "Nutraceuticals",
        description: "Nutraceuticals promote general well-being and control symptoms by combining medicinal properties with nutritional value. We offer a variety of innovative wellness products.",
        icon: FlaskConical,
        heroImage: "/assets/images/products/nutraceuticals_hero.jpg",
        features: [],
        sections: [
            {
                title: "Nutrients can be the new ingredient to your product",
                image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=2070&auto=format&fit=crop",
                content: "Nutraceuticals are products that possess medicinal properties along with nutritional value. They promote general well-being, control symptoms, and help to prevent fatal diseases. The non-specific therapy of nutraceuticals has immense therapeutic effects, ensuring safe consumption."
            },
            {
                title: "Our Range of Products",
                image: "/assets/images/products/nutraceuticals_range.jpg",
                content: "We believe in exploring new therapies for well-being. Nutraceuticals have been a great option to support our belief. As a result, we offer a variety of nutraceutical products for our clients. Please check out our products and contact us as per your requirements."
            }
        ]
    },
    "excipients": {
        title: "Excipients",
        description: "Excipients play a central role in medicine development by aiding manufacturing processes, ensuring stability, and acting as carriers for easy absorption.",
        icon: FlaskConical,
        heroImage: "/assets/images/products/excipients_lab.jpg",
        features: [],
        sections: [
            {
                title: "To support the key ingredient",
                image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2070&auto=format&fit=crop",
                content: "Excipients (preservatives, colorants, diluents) are everything other than APIs that have no direct therapeutic action. They play a central role in medicine development, aiding manufacturing processes, protecting and ensuring stability for patient acceptability, and assisting in product identification, integrity maintenance, effectiveness, and overall safety. Additionally, they act as carriers for the easy absorption of medicines."
            },
            {
                title: "Our Range of Products",
                image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
                content: "MEDROVERZ has an exceptional range of high-functionality excipients. Our excipient formulations are done following regulatory accreditations and guidelines. We assure our clients that we provide safe and effective excipients. Please check out our range of available excipients and contact us with your requirements."
            }
        ]
    },
    "cdmo": {
        title: "Contract Development Manufacturing Organization",
        description: "MEDROVERZ offers comprehensive CDMO services, providing end-to-end solutions from preformulation to commercial manufacturing and packaging for diverse therapeutic forms.",
        icon: FlaskConical,
        heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
        features: [],
        sections: [
            {
                title: "Empowering Pharmaceutical Development and Manufacturing",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                content: "MEDROVERZ offers comprehensive Contract Development and Manufacturing Organization (CDMO) services. With our state-of-the-art facilities and experienced team, we provide end-to-end solutions for pharmaceutical product development, formulation, manufacturing, and packaging. Our CDMO services ensure efficient and high-quality production, helping our clients effectively bring their innovative medicines to the market.\n\nOur CDMO services are designed to streamline the pharmaceutical development process and accelerate time to market. From initial formulation development and optimization to scale-up and commercial manufacturing, we leverage our extensive experience and industry best practices to deliver superior results."
            },
            {
                title: "Preformulation",
                image: "https://images.unsplash.com/photo-1532187875620-1b4138283f6b?auto=format&fit=crop&q=80&w=1000",
                content: "MEDROVERZ's preformulation services include a comprehensive analysis of active pharmaceutical ingredients (APIs), including those that pose unique challenges. The team also offers valuable insights and solutions to optimize the formulation process, ensuring the success of your pharmaceutical development."
            },
            {
                title: "Pharmaceutical Formulation Development",
                image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1000",
                content: "Our company's pharmaceutical formulation development services specialize in optimizing dosage forms for various products, including those with poor solubility or bioavailability. We leverage our expertise to enhance drug delivery and maximize therapeutic efficacy."
            },
            {
                title: "Analytical Services",
                image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=1000",
                content: "A team of specialists comprises the analytical services, who work closely with our formulation and manufacturing teams, providing expert advice and insights."
            },
            {
                title: "Phase I Clinical Manufacturing",
                image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1000",
                content: "Our Phase I Clinical Manufacturing services include developing and producing early clinical formulations for the First in Human trials and the clinical evaluation of your API."
            },
            {
                title: "Phase II & III Clinical Manufacturing",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
                content: "We are fully equipped and accredited to handle Phase II and small-scale Phase III clinical manufacturing, offering a wide range of product manufacturing services."
            },
            {
                title: "Commercial Manufacture & Packaging",
                image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000",
                content: "Licensed by MHRA for commercial manufacturing and packaging services, our offerings include contract packaging and assembly to meet your commercial manufacturing needs."
            },
            {
                title: "Controlled Substances",
                image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=2070&auto=format&fit=crop",
                content: "With over ten years of experience, we have specialized in developing and manufacturing controlled substances, successfully converting them into various dosage forms. Our expertise ensures the safe and compliant handling of controlled substances throughout manufacturing."
            },
            {
                title: "Clinical Trial Supply",
                image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a1930?auto=format&fit=crop&q=80&w=1000",
                content: "We offer a complete range of packaging solutions for solid and liquid dosages for clinical trials. Our packaging is done with utmost care and is accompanied by full QP release certification, ensuring the highest quality standards for clinical trial supplies."
            },
            {
                title: "Live Biotherapeutics Drug Delivery",
                image: "https://images.unsplash.com/photo-1579152392437-080518d84424?q=80&w=2070&auto=format&fit=crop",
                content: "Our expertise in live biotherapeutics drug delivery enables us to provide innovative solutions for developing and producing these specialized products."
            },
            {
                title: "Orphan Drugs",
                image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=2070&auto=format&fit=crop",
                content: "We are equipped to support the development and commercialization of Orphan Drugs. From preclinical and formulation development to small-scale commercialization, our comprehensive services and expertise ensure a seamless journey for Orphan Drug molecules, helping bring life-changing treatments to needy patients."
            },
            {
                title: "Specials Manufacturing",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                content: "As one of the limited number of contract manufacturers holding an MRHA license, we specialize in the manufacturing and supply of specials. Our expertise and capabilities enable us to meet the unique requirements of special products, ensuring high quality and compliance with regulatory standards."
            },
            {
                title: "Commitment to Quality & Partnership",
                image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop",
                content: "At MEDROVERZ, we understand the critical importance of quality and compliance in the pharmaceutical industry. We adhere to stringent regulatory standards, including Good Manufacturing Practices (GMP), to ensure product quality, safety, and efficacy. Our robust quality management systems and rigorous quality control procedures guarantee that our clients receive pharmaceutical products that meet the highest industry standards."
            }
        ]
    },
    "cro": {
        title: "Contract Research Organization",
        description: "MEDROVERZ is a leading CRO providing high-quality research, biopharmaceutical development, bioassay development, and preclinical research services to accelerate drug discovery.",
        icon: FlaskConical,
        heroImage: "https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=2070&auto=format&fit=crop",
        features: [],
        sections: [
            {
                title: "Accelerating Drug Discovery and Development",
                image: "https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=2070&auto=format&fit=crop",
                content: "MEDROVERZ is one of the leading Contract Research Organization (CRO) dedicated to providing high-quality research and development services to the pharmaceutical, biotechnology, and research sectors. With ten years of experience and a team of skilled professionals, we are committed to delivering innovative solutions and accelerating the drug development process.\n\nOur services cover biopharmaceutical development, bioassay development, and preclinical research. We provide efficacy testing, sample analysis, immuno-histological testing, and large data processing using bio-statistics and bio-informatics. Additionally, we offer custom productions such as monoclonal and polyclonal antibodies, proteins and peptides, biological samples, and gene synthesis."
            },
            {
                title: "Biostatistics and Bioinformatics",
                content: "Biostatistics and bioinformatics are crucial in analyzing and interpreting complex biomedical data. It enables researchers and pharmaceutical companies to derive meaningful insights and make informed decisions. Our team of skilled biostatisticians and bioinformaticians collaborate closely with clients to address various research challenges. We also provide comprehensive statistical analysis and data management services, ensuring robust study design, accurate data collection, and rigorous statistical modeling. This includes sample size determination, hypothesis testing, survival analysis, multivariate analysis, and more.\n\nIn addition, our bioinformatics expertise allows us to handle large-scale biological data, such as genomic, proteomic, and metabolomic data. We employ advanced computational techniques and algorithms to analyze and interpret complex datasets, facilitating the identification of patterns, biomarkers, and potential therapeutic targets."
            },
            {
                title: "Efficacy Testing",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                content: "We provide efficacy testing services as part of our comprehensive Contract Research Organization (CRO) offerings. Efficacy testing is crucial in assessing the effectiveness and performance of pharmaceutical products or treatments. Our experienced team conducts rigorous testing to evaluate the efficacy of various drug formulations, dosage forms, or therapeutic interventions.\n\nOur efficacy testing services encompass a wide range of assessments, including in vitro and in vivo studies, to measure the desired outcomes of a pharmaceutical product. This may involve evaluating drug potency, pharmacological activity, bioavailability, safety, and therapeutic response."
            },
            {
                title: "Immunohistology",
                image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a1930?auto=format&fit=crop&q=80&w=1000",
                content: "We offer customized solutions for visualizing specific proteins in tissue samples. These include sample preparation, sectioning, staining, immunohistochemistry, antibody validation, in situ hybridization, slide analysis, and scanning. Partner with us for reliable results and supports research and diagnostic applications in the pharmaceutical and biotechnology industries."
            },
            {
                title: "Lateral Flow Immunoassays",
                image: "https://images.unsplash.com/photo-1579152276506-dd02ef25458a?q=80&w=2070&auto=format&fit=crop",
                content: "MEDROVERZ provides specialized services in Lateral Flow Immunoassays. Our experienced team offers comprehensive support in developing and producing Lateral Flow kits tailored to meet specific customer requirements. This includes immunoassay definition, reagent and material selection, sample incubation optimization, product characterization, and sample analysis. Through our expertise in Lateral Flow Immunoassays, we ensure accurate and reliable results for diagnostic and analytical applications."
            },
            {
                title: "Sample Analysis",
                image: "https://images.unsplash.com/photo-1532187875620-1b4138283f6b?q=80&w=2070&auto=format&fit=crop",
                content: "Our experienced team of scientists and technicians utilizes advanced analytical techniques to analyze various samples, including pharmaceuticals, biological samples, chemicals, and more. We employ validated methodologies and state-of-the-art instruments to ensure accurate and reliable results. Our sample analysis services include qualitative and quantitative analysis, purity testing, stability studies, and impurity profiling."
            }
        ]
    },
    "cyanation": {
        title: "Cyanation Chemistry",
        description: "MEDROVERZ specializes in large-scale cyanation reactions, managing hazardous reagents and complex transformations with unparalleled safety and precision.",
        icon: FlaskConical,
        heroImage: "https://images.unsplash.com/photo-1581092334651-ddf26d9a1930?auto=format&fit=crop&q=80&w=1000",
        features: [],
        sections: [
            {
                title: "Applications",
                image: "https://images.unsplash.com/photo-1603398938378-e54eab446ddd?q=80&w=2070&auto=format&fit=crop",
                content: "Critical step in the synthesis of anti-viral agents like Remdesivir and various specialized intermediates."
            },
            {
                title: "Infrastructure",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                content: "Dedicated high-containment vessels and scrubber systems for handling cyanide derivatives safely."
            }
        ]
    },
    "cdsco-fda": {
        title: "CDSCO & State FDA Licenses",
        description: "Comprehensive support for obtaining and maintaining licenses from CDSCO and State FDA authorities. We ensure full compliance with regulatory requirements for pharmaceutical manufacturing and distribution.",
        icon: FileText,
        heroImage: "/assets/images/products/cdsco_factory.jpg",
        features: [],
        sections: [
            {
                title: "Licensing Support",
                image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop",
                content: "Expert guidance on manufacturing licenses, loan licenses, and distribution permits across various states in India."
            },
            {
                title: "Regulatory Strategy",
                image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop",
                content: "Strategic planning for new product approvals and facility registration with national and state authorities."
            }
        ]
    },
    "who-gmp": {
        title: "WHO-GMP & Schedule M Support",
        description: "End-to-end consultancy for achieving WHO-GMP certification and Schedule M compliance. We help you elevate your manufacturing standards to meet international quality benchmarks.",
        icon: CheckCircle2,
        heroImage: "/assets/images/products/who_gmp_hero.jpg",
        features: [],
        sections: [
            {
                title: "Quality Management",
                image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=2070&auto=format&fit=crop",
                content: "Assistance in developing and implementing Quality Management Systems (QMS) compliant with WHO and local standards."
            },
            {
                title: "Facility Upgradation",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
                content: "Technical advice on facility design, cleanroom standards, and equipment qualification to meet certification requirements."
            }
        ]
    },
    "plant-doc": {
        title: "Plant Documentation & Inspections",
        description: "Rigorous documentation management and inspection readiness programs. We prepare your facility for successful audits by domestic and international regulatory bodies.",
        icon: Info,
        heroImage: "/assets/images/products/plant_doc_hero.jpg",
        features: [],
        sections: [
            {
                title: "Documentation Control",
                image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?q=80&w=2069&auto=format&fit=crop",
                content: "Management of site master files, standard operating procedures (SOPs), and batch manufacturing records (BMRs)."
            },
            {
                title: "Inspection Readiness",
                image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2070&auto=format&fit=crop",
                content: "Comprehensive mock audits and staff training to ensure zero-deficiency results during actual regulatory inspections."
            }
        ]
    },
    // Add other items as needed...
};

export default function DetailPage() {
    const { category, id } = useParams();
    const data = detailsData[id || category || ""];

    if (!data) {
        return (
            <Layout>
                <div className="py-20 text-center">
                    <h1 className="text-2xl font-bold">Information Coming Soon</h1>
                    <p className="text-slate-500 mt-4">We are currently updating our detailed documentation for {id}.</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <section className="relative bg-slate-900 py-12 lg:py-20 overflow-hidden flex items-center justify-center min-h-[40vh]">
                {/* Heavenly Detail Hero Background */}
                {data.bgImage && (
                    <div
                        className="absolute inset-0 bg-cover bg-fixed opacity-40 mix-blend-multiply"
                        style={{ backgroundImage: `url('${data.bgImage}')` }}
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Content Side */}
                    <div className="text-left animate-in fade-in slide-in-from-left-8 duration-1000">
                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-8 tracking-tight leading-tight">
                            {data.title}
                        </h1>
                        <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed font-medium max-w-2xl">
                            {data.description}
                        </p>
                    </div>

                    {/* Image Side */}
                    <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000">
                        <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-indigo-500/30 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
                            <img
                                src={data.heroImage || "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2080&auto=format&fit=crop"}
                                alt={data.title}
                                className="w-full h-full object-cover transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
                        </div>
                    </div>
                </div>
            </div>
            </section>

            <section className="py-12 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-24 lg:space-y-32">
                        {data.sections.filter((s: any) => s.type !== "table").map((section: any, i: number) => (
                            <div
                                key={i}
                                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Text Content */}
                                <div className="flex-1 space-y-8">
                                    <div className="inline-flex items-center gap-4">
                                        <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
                                        <span className="text-teal-600 font-bold uppercase tracking-widest text-xs">Section {i + 1}</span>
                                    </div>
                                    <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">
                                            {section.title}
                                        </span>
                                    </h2>
                                    <p className="text-slate-600 leading-relaxed text-lg font-medium">
                                        {section.content}
                                    </p>
                                    <div className="pt-4 flex flex-wrap gap-3">
                                        <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider">
                                            Quality Standards
                                        </div>
                                        <div className="px-4 py-2 bg-teal-50 border border-teal-100 rounded-full text-xs font-bold text-teal-600 uppercase tracking-wider">
                                            GMP Certified
                                        </div>
                                    </div>
                                </div>

                                {/* Image Side */}
                                <div className="flex-1 w-full relative group">
                                    <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-indigo-500/20 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
                                        <img
                                            src={section.image || `https://images.unsplash.com/photo-1579152276506-dd02ef25458a?q=80&w=2070&auto=format&fit=crop`}
                                            alt={section.title}
                                            className="w-full h-full object-cover transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Full-width Table Sections */}
                    {data.sections.filter((s: any) => s.type === "table").map((section: any, i: number) => (
                        <div key={`table - ${i} `} className="mt-16 bg-white border border-teal-100/30 rounded-[2.5rem] shadow-2xl overflow-hidden group">
                            <div className="p-10 border-b border-teal-100 bg-gradient-to-r from-teal-500 to-cyan-600 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 bg-white/5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                <h3 className="text-3xl font-extrabold flex items-center justify-center gap-4 relative z-10 uppercase tracking-tight">
                                    {section.title}
                                </h3>
                                <div className="mt-2 text-teal-50/80 font-medium italic relative z-10 text-sm">Comprehensive Active Pharmaceutical Ingredients List</div>
                            </div>
                            <div className="overflow-x-auto p-6 sm:p-12 bg-white">
                                <table className="w-full text-center text-[13px] text-slate-700 border-separate border-spacing-2 mx-auto max-w-6xl">
                                    <tbody>
                                        {Array.from({ length: Math.ceil(section.items.length / 3) }).map((_, rowIndex) => (
                                            <tr key={rowIndex}>
                                                {[0, 1, 2].map((colOffset) => {
                                                    const item = section.items[rowIndex * 3 + colOffset];
                                                    return (
                                                        <td
                                                            key={colOffset}
                                                            className={`py - 3.5 px - 6 w - 1 / 3 rounded - xl border border - teal - 50 / 50 font - semibold transition - all duration - 300
                                                                ${item ? 'bg-slate-50/50 hover:bg-teal-500 hover:text-white hover:shadow-lg hover:shadow-teal-500/20 hover:scale-[1.02] cursor-default text-slate-800' : 'opacity-0'} `}
                                                        >
                                                            {item || ""}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </Layout>
    );
}
