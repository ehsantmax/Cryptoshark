"use client";

import { useState } from "react";
import { Badge } from "../badge";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

const EMPTY_VALUE_PLACEHOLDER = "—";
const DESCRIPTION_PREVIEW_LENGTH = 320;

function isValidNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function formatNumber(numberValue) {
  if (!isValidNumber(numberValue)) return EMPTY_VALUE_PLACEHOLDER;

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(numberValue);
}

function formatDate(dateString) {
  if (!dateString) return EMPTY_VALUE_PLACEHOLDER;

  const parsedDate = new Date(dateString);
  if (Number.isNaN(parsedDate.getTime())) return EMPTY_VALUE_PLACEHOLDER;

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function stripHtmlTags(htmlString) {
  if (!htmlString) return "";

  return htmlString
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\r\n/g, "\n")
    .trim();
}

function getHostnameFromUrl(urlString) {
  try {
    return new URL(urlString).hostname.replace(/^www\./, "");
  } catch {
    return urlString;
  }
}

export default function CryptoInfos({ data, cryptoDetail }) {
  console.log(cryptoDetail);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  if (!cryptoDetail) return null;

  const marketData = cryptoDetail.market_data;

  /* Description */
  const plainDescription = stripHtmlTags(cryptoDetail.description?.en);
  const isDescriptionLong =
    plainDescription.length > DESCRIPTION_PREVIEW_LENGTH;
  const visibleDescription =
    isDescriptionLong && !isDescriptionExpanded
      ? `${plainDescription.slice(0, DESCRIPTION_PREVIEW_LENGTH).trimEnd()}…`
      : plainDescription;

  /* Facts table */
  const categoryNames = (cryptoDetail.categories ?? []).filter(Boolean);

  const coinFacts = [
    { label: "Name", value: cryptoDetail.name || EMPTY_VALUE_PLACEHOLDER },
    {
      label: "Symbol",
      value: cryptoDetail.symbol
        ? cryptoDetail.symbol.toUpperCase()
        : EMPTY_VALUE_PLACEHOLDER,
    },
    {
      label: "Rank",
      value: cryptoDetail.market_cap_rank
        ? `#${cryptoDetail.market_cap_rank}`
        : EMPTY_VALUE_PLACEHOLDER,
    },
    { label: "Genesis date", value: formatDate(cryptoDetail.genesis_date) },
    {
      label: "Hashing algorithm",
      value: cryptoDetail.hashing_algorithm || EMPTY_VALUE_PLACEHOLDER,
    },
    {
      label: "Circulating supply",
      value: formatNumber(marketData?.circulating_supply),
    },
    { label: "Total supply", value: formatNumber(marketData?.total_supply) },
    {
      label: "Max supply",
      value: marketData?.max_supply
        ? formatNumber(marketData.max_supply)
        : "Unlimited / unknown",
    },
  ];

  /* Links */
  const homepageUrl = cryptoDetail.links?.homepage?.find(Boolean);
  const whitepaperUrl = cryptoDetail.links?.whitepaper;
  const githubUrl = cryptoDetail.links?.repos_url?.github?.find(Boolean);
  const subredditUrl = cryptoDetail.links?.subreddit_url;
  const twitterHandle = cryptoDetail.links?.twitter_screen_name;
  const explorerUrls = (cryptoDetail.links?.blockchain_site ?? [])
    .filter(Boolean)
    .slice(0, 3);

  const linkItems = [
    homepageUrl && { href: homepageUrl, label: "Website" },
    whitepaperUrl && { href: whitepaperUrl, label: "Whitepaper" },
    githubUrl && { href: githubUrl, label: "GitHub" },
    subredditUrl && { href: subredditUrl, label: "Reddit" },
    twitterHandle && {
      href: `https://twitter.com/${twitterHandle}`,
      label: `@${twitterHandle}`,
    },
    ...explorerUrls.map((explorerUrl) => ({
      href: explorerUrl,
      label: getHostnameFromUrl(explorerUrl),
    })),
  ].filter(Boolean);

  return (
    <div className="flex w-full flex-col gap-6 p-2.5">
      {/* Description */}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-(--text-primary)">
          About {cryptoDetail.name}
        </h3>

        {plainDescription ? (
          <>
            <p className="whitespace-pre-line leading-7 text-(--text-secondary)">
              {visibleDescription}
            </p>
            {isDescriptionLong && (
              <button
                type="button"
                onClick={() =>
                  setIsDescriptionExpanded((previous) => !previous)
                }
                className="w-fit text-sm font-medium text-(--text-primary) underline underline-offset-4"
              >
                {isDescriptionExpanded ? "Show less" : "Read more"}
              </button>
            )}
          </>
        ) : (
          <p className="text-(--text-secondary)">
            No description is available for this coin.
          </p>
        )}
      </div>

      <Separator />

      {/* Facts */}
      <Table className="w-full">
        <TableBody>
          {coinFacts.map((fact) => (
            <TableRow key={fact.label} className="hover:bg-(--card-bg-hover)">
              <TableCell className="p-3 text-(--text-secondary)">
                {fact.label}
              </TableCell>
              <TableCell className="p-3 text-right font-medium text-(--text-primary)">
                {fact.value}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Categories */}
      {categoryNames.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-(--text-primary)">
            Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categoryNames.map((categoryName) => (
              <Badge key={categoryName} variant="secondary">
                {categoryName}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      {linkItems.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-(--text-primary)">Links</h3>
          <div className="flex flex-wrap gap-2">
            {linkItems.map((linkItem) => (
              <a
                key={linkItem.href}
                href={linkItem.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                <Badge
                  variant="link"
                  className="px-3 py-1 text-(--text-primary) hover:bg-(--card-bg-hover)"
                >
                  {linkItem.label}
                </Badge>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
