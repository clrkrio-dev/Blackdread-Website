import hoodieBlackUrl from '../assets/3d model/blkdrd_hoodie_hood_down.glb?url';
import hoodieCharcoalUrl from '../assets/3d model/blkdrd_hoodie_charcoal.glb?url';
import teeBoneUrl from '../assets/3d model/blkdrd_tee_white.glb?url';
import teeBlackUrl from '../assets/3d model/blkdrd_tee_black.glb?url';
import teeAshUrl from '../assets/3d model/blkdrd_tee_ash.glb?url';
import shortsBlackUrl from '../assets/3d model/blkdrd_shorts_black.glb?url';
import shortsAshUrl from '../assets/3d model/blkdrd_shorts_ash.glb?url';
import capBlackUrl from '../assets/3d model/blkdrd_cap_black.glb?url';
import capBoneUrl from '../assets/3d model/blkdrd_cap_bone.glb?url';

export const GLB_BY_PRODUCT = {
  'hood-blk': hoodieBlackUrl,
  'hood-chr': hoodieCharcoalUrl,
  'tee-logo-blk': teeBlackUrl,
  'tee-big-bone': teeBoneUrl,
  'tee-tag-ash': teeAshUrl,
  'short-blk': shortsBlackUrl,
  'short-ash': shortsAshUrl,
  'cap-blk': capBlackUrl,
  'cap-bone': capBoneUrl,
};

export const GLB_BY_TYPE = {
  hood: hoodieBlackUrl,
  tee: teeBoneUrl,
  shorts: shortsBlackUrl,
  cap: capBlackUrl,
};

export function modelForProduct(p) {
  if (!p) return teeBoneUrl;
  return p.model || GLB_BY_PRODUCT[p.id] || GLB_BY_TYPE[p.type] || teeBoneUrl;
}
