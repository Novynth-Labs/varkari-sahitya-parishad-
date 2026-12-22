import { useTranslations } from "next-intl";
import { FilterChips } from "@/components/filter/FilterChips";
import { FilteredList } from "@/components/filter/FilteredList";
import { PhotoCredits } from "@/components/gallery/PhotoCredits";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { MediaTile } from "@/components/ui/MediaTile";
import { gallery } from "@/lib/content/gallery";
import { galleryCategories } from "@/lib/content/schemas";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("gallery");

const sizeClasses = {
  large: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
};

export default function GalleryPage() {
  const t = useTranslations("Gallery");
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");

  return (
    <>
      <PageBanner title={pages("gallery.title")}>
        <Breadcrumb current={nav("gallery")} />
      </PageBanner>

      <div className="page-container py-11">
        <FilterChips
          param="category"
          label={t("filterLabel")}
          options={(
            ["all", "photo", "video", ...galleryCategories] as const
          ).map((value) => ({ value, label: t(value) }))}
        />
        <div className="mt-6">
          <FilteredList
            param="category"
            defaultTag="all"
            empty={t("empty")}
            className="grid auto-rows-[7.5rem] grid-flow-dense grid-cols-2 gap-3 xs:auto-rows-[8.5rem] sm:auto-rows-[11rem] md:auto-rows-[9.3125rem] md:grid-cols-4 lg:gap-[0.9375rem] xl:auto-rows-[10.5rem]"
            items={gallery.map((item, index) => ({
              id: item.id,
              tags: ["all", item.type, item.category],
              className: item.size && sizeClasses[item.size],
              content: (
                <MediaTile
                  item={item}
                  eager={index === 0}
                  sizes={
                    item.size === "large" || item.size === "wide"
                      ? "(min-width: 1920px) 33vw, (min-width: 769px) 620px, 100vw"
                      : "(min-width: 1920px) 17vw, (min-width: 769px) 310px, 50vw"
                  }
                  className="h-full"
                />
              ),
            }))}
          />
        </div>
        <PhotoCredits />
      </div>
    </>
  );
}
