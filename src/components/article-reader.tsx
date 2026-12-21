import { absoluteAssetUrl } from "@/lib/asset-origin";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ZoomIn, ZoomOut, X, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import page20 from "@/assets/ozone-news-page-20.asset.json";
import page21 from "@/assets/ozone-news-page-21.asset.json";
const pages = [page20, page21];
export function ArticleReader() {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const asset = pages[page] ?? page20;
  return (
    <Dialog.Root>
      <div className="article-preview">
        <img
          src={absoluteAssetUrl(page20.url)}
          alt="Opening page of Dave Heberle’s OZONE NEWS article, printed page 20"
          loading="lazy"
        />
        <div>
          <div className="eyebrow">OZONE NEWS · NOVEMBER 2025</div>
          <h2>Read Dave’s published article</h2>
          <p>Introducing Ozone Technology to the Masses; Residential Ozone-Assisted Laundering.</p>
          <p className="small-note">
            By Dave Heberle · Volume 53, Number 6 · Pages 20–21
            <br />© International Ozone Association. Displayed with permission.
          </p>
          <Dialog.Trigger asChild>
            <Button
              onClick={() => {
                setPage(0);
                setZoom(false);
              }}
            >
              <BookOpen /> Read the article
            </Button>
          </Dialog.Trigger>
        </div>
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="reader-overlay" />
        <Dialog.Content className="reader-dialog">
          <div className="reader-toolbar">
            <Dialog.Title>Dave Heberle · OZONE NEWS</Dialog.Title>
            <div className="reader-controls">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Previous article page"
                title="Previous page"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                <ArrowLeft />
              </Button>
              <span>Page {20 + page} of 21</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Next article page"
                title="Next page"
                disabled={page === 1}
                onClick={() => setPage(page + 1)}
              >
                <ArrowRight />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={zoom ? "Zoom out article" : "Zoom in article"}
                title={zoom ? "Zoom out" : "Zoom in"}
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </Button>
              <Dialog.Close asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close article"
                  title="Close article"
                >
                  <X />
                </Button>
              </Dialog.Close>
            </div>
          </div>
          <Dialog.Description className="sr-only">
            Authorized article snapshots, printed pages 20 and 21. Use the page and zoom controls to
            read.
          </Dialog.Description>
          <div className="reader-scroll">
            <img
              className={zoom ? "reader-image reader-image-zoom" : "reader-image"}
              src={absoluteAssetUrl(asset.url)}
              alt={`OZONE NEWS article printed page ${20 + page}`}
            />
          </div>
          <div className="reader-pagenav">
            <Button
              variant="outline"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              <ArrowLeft /> Page 20
            </Button>
            <div className="reader-dots">
              {pages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === page ? "reader-dot reader-dot-active" : "reader-dot"}
                  aria-label={`Go to printed page ${20 + i}`}
                  aria-current={i === page ? "page" : undefined}
                  onClick={() => setPage(i)}
                />
              ))}
            </div>
            <Button
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage(page + 1)}
            >
              Page 21 <ArrowRight />
            </Button>
          </div>
          <p className="reader-attribution">
            © International Ozone Association · November 2025 · Displayed with permission.
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
