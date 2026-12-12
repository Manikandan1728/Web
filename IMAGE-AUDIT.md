# Image Audit — Classic Fogg Equipments Website

**Audit rule:** An image or video may appear only where it truly shows what its slot or caption says. No random, generic, AI-made, or stock pictures as stand-ins. An empty slot is better than a wrong picture.

**Summary:**
- **Removed:** 23 image sets (45 `.webp` files total across `public/images/*.webp` and `public/images/stock/*.webp`) — 10 Unsplash stock images + 13 AI-generated stand-ins.
- **Kept (verified client media):** 4 real photos in `public/images/real/` (`pump-01.webp`, `ro-plant-01.webp`, `ro-plant-02.webp`, `ro-plant-03.webp`) and 3 real videos + 3 posters in `public/videos/`.

## Audited Non-Real Files (`public/images/*.webp` & `public/images/stock/*.webp`)

| File (root & `stock/`) | What it really shows | Slot it was used in | Decision |
|---|---|---|---|
| `hero-mill.webp` | AI-generated wide view of a textile spinning hall with ceiling mist lines | Home hero (`hero-mill`) | **REMOVE** — AI-generated stand-in, not a real photo of a Classic Fogg installation |
| `nozzle-01.webp` | AI-generated studio render of a brass/SS fog nozzle on white background | Nozzle showcase, Gallery (`nozzle-01`) | **REMOVE** — AI-generated stand-in, not Classic Fogg hardware |
| `nozzle-02.webp` | AI-generated close-up of a stainless nozzle spraying mist on dark background | Nozzle showcase, Gallery (`nozzle-02`) | **REMOVE** — AI-generated stand-in, not Classic Fogg hardware |
| `nozzle-03.webp` | AI-generated brass fog nozzle threaded on a stainless T-fitting | Nozzle showcase, Gallery (`nozzle-03`) | **REMOVE** — AI-generated stand-in, not Classic Fogg hardware |
| `nozzle-04.webp` | Unsplash stock photo of an outdoor park misting pole | Nozzle showcase, Gallery (`nozzle-04`) | **REMOVE** — generic outdoor park mist pole, not a textile fog nozzle |
| `nozzle-05.webp` | Unsplash stock macro photo of a blue water-drop splash crown | Nozzle showcase, Gallery (`nozzle-05`) | **REMOVE** — water splash macro, not a fog nozzle |
| `nozzle-06.webp` | Unsplash stock macro photo of a falling blue water-drop column | Nozzle showcase, Gallery (`nozzle-06`) | **REMOVE** — water drop macro, not a fog nozzle |
| `pump-01.webp` (in root & `stock/`) | Unsplash stock photo of grey transformer/substation conservator valves with pink handwheels (already overridden by `real/pump-01.webp` in manifest) | Previously `stock/pump-01` fallback | **REMOVE** — shows substation valves, not a pump; `real/pump-01.webp` is used instead |
| `pump-02.webp` | Unsplash stock photo of outdoor grey PVC pipes and centrifugal pumps | Gallery (`pump-02`) | **REMOVE** — generic utility centrifugal pumps, not a HUMIFOGG high-pressure unit |
| `controller-01.webp` | Unsplash stock photo of an `iRidi` DIN-rail building-automation server rack | Automation & Controllers page, Gallery (`controller-01`) | **REMOVE** — third-party home/building automation server rack, not a HUMIFOGG controller |
| `install-01.webp` | AI-generated wide view of a weaving loom hall with ceiling fogging lines | Direct Humidification page, Industries (Weaving), Gallery (`install-01`) | **REMOVE** — AI-generated stand-in, replaced by real ceiling-fogging video where appropriate |
| `install-02.webp` | AI-generated stainless supply air chamber fitted with mist manifolds and eliminator louvers | Plant Modification page, Gallery (`install-02`) | **REMOVE** — AI-generated stand-in, replaced by real nozzle-line installation video |
| `install-03.webp` | AI-generated spinning hall aisle with overhead fogging mist | Industries (Spinning Mills), Gallery (`install-03`) | **REMOVE** — AI-generated stand-in, replaced by real spinning hall walkthrough video |
| `install-04.webp` | Unsplash stock photo of a generic textile production floor with silver overhead HVAC ducts | Industries (Knitting), Gallery (`install-04`) | **REMOVE** — generic factory scene, not a Classic Fogg installation |
| `install-05.webp` | Unsplash stock photo of a yarn winding machine in retro lighting | Industries (Garment & Packing), Gallery (`install-05`) | **REMOVE** — generic machinery photo, not a Classic Fogg installation |
| `install-06.webp` | AI-generated warehouse with cotton bales, cartons, and overhead mist lines | Industries (Warehouses & Godowns), Gallery (`install-06`) | **REMOVE** — AI-generated stand-in |
| `install-07.webp` | AI-generated close-up of clamped copper and SS pipes with brass nozzles | Gallery (`install-07`) | **REMOVE** — AI-generated stand-in |
| `install-08.webp` | AI-generated utility room with twin vertical SS pumps, blue FRP tanks, and control box | Home Complete Package, About intro, Gallery (`install-08`) | **REMOVE** — AI-generated stand-in, replaced on Home with `real/pump-01.webp` |
| `ro-domestic.webp` | AI-generated white/blue wall-mounted domestic RO purifier | RO 10 LPH card, Industries (Homes & Offices), Gallery (`ro-domestic`) | **REMOVE** — AI-generated stand-in, not Classic RO hardware |
| `ro-250lph.webp` | AI-generated commercial RO skid on white studio background | RO 250 LPH card, Gallery (`ro-250lph`) | **REMOVE** — AI-generated stand-in, not Classic RO hardware |
| `ro-500lph.webp` | AI-generated twin-vessel commercial RO skid on white studio background | RO 500 LPH card, Industries (Hostels/Hospitals/Schools), Gallery (`ro-500lph`) | **REMOVE** — AI-generated stand-in, not Classic RO hardware |
| `ro-1000lph.webp` | Unsplash stock photo of four grey FRP cylinders with blank white labels next to a blue tank | RO 1,000 LPH card, Industries (Factories), Gallery (`ro-1000lph`) | **REMOVE** — generic FRP/gas-style cylinders, not a Classic RO plant |
| `ro-2000lph.webp` | Unsplash stock photo of a glass being filled with drinking water | Home RO teaser, RO 2,000 LPH card, Gallery (`ro-2000lph`) | **REMOVE** — glass of water, not an RO plant; Home RO teaser now uses `real/ro-plant-03.webp` |

## Verified Client Media (Preserved Untouched)

| File | What it really shows | Slots / Pages | Decision |
|---|---|---|---|
| `public/images/real/pump-01.webp` | High-pressure triplex pump and electric motor mounted on a blue frame with brass manifold and pressure gauge | Home ("Complete package"), Fog Nozzles & Pumps page, Gallery | **KEEP** |
| `public/images/real/ro-plant-01.webp` | Stainless-steel skid RO plant with vertical blue FRP vessel, single membrane housing, dosing pump on white tank, rotameters, control panel | RO Water Purifiers page, Gallery | **KEEP** |
| `public/images/real/ro-plant-02.webp` | Commercial SS-skid RO plant with FRP vessel, twin blue cartridge filters, two membrane housings, vertical multistage pump, control panel | RO Water Purifiers page, Gallery | **KEEP** |
| `public/images/real/ro-plant-03.webp` | Commercial SS-skid RO plant with tall blue FRP vessel, cartridge filter, dosing pump, rotameters, vertical multistage pump | Home ("RO teaser band"), RO Water Purifiers page, Gallery | **KEEP** |
| `public/videos/fogging-ceiling-mill.mp4` (+ poster) | Fog discharging from ceiling nozzle lines inside a textile mill | Home ("See HUMIFOGG in action"), Direct Humidification page | **KEEP** |
| `public/videos/nozzle-line-installation-portrait.mp4` (+ poster) | Nozzle line installation work | Home ("How it works" installation step), Plant Modification page, Direct Humidification page | **KEEP** |
| `public/videos/spinning-hall-walkthrough-portrait.mp4` (+ poster) | Spinning hall aisle walkthrough with operating machinery | Industries ("Spinning Mills" card), Direct Humidification page | **KEEP** |
