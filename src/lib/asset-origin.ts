/**
 * Address that serves every uploaded photo and the logo. Image links are made absolute with it
 * so they load on any host: the relative /__l5e path only exists on Lovable hosting.
 */
export const ASSET_ORIGIN = "https://ohzone-laundry.lovable.app";

export const absoluteAssetUrl = (url: string) =>
  /^https?:\/\//.test(url) ? url : `${ASSET_ORIGIN}${url}`;
