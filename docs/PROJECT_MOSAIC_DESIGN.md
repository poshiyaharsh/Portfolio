# Project Mosaic Design Specification

## Concept
Replaces the equal-sized 3-column project card grid on `/` with a **12-column Asymmetric Bento Grid** wrapped in a single unified rectangular exhibition frame (`rounded-[20px]`, `p-2.5 sm:p-3`, `gap-2 sm:gap-2.5`).

## Desktop (`lg:grid-cols-12`, `lg:auto-rows-[115px]`)
- **Slot 0 (`featured-large`, `col-span-5 row-span-4`):** *KrishiSetu AI* (490px tall flagship on left)
- **Slot 1 (`wide`, `col-span-7 row-span-2`):** *StackDoctor* (240px top-right)
- **Slot 2 (`wide`, `col-span-7 row-span-2`):** *Hackathon Idea Generator Agent* (240px mid-right)
- **Slot 3 (`wide`, `col-span-5 row-span-2`):** *StayHive* (240px bottom-left)
- **Slot 4 (`standard`, `col-span-4 row-span-2`):** *Clutch* (240px bottom-mid)
- **Slot 5 (`compact`, `col-span-3 row-span-2`):** *Moonshine & Money* (240px bottom-right)

## Responsive Variants
- **Tablet (`md:grid-cols-8`):** Full-width flagship (`300px`), 2-up secondary (`220px`), full-width supporting (`210px`), 2-up bottom (`210px`).
- **Mobile (`grid-cols-2`):** Full-width flagship (`240px`), 2-up (`190px`), full-width (`190px`), 2-up (`190px`).
