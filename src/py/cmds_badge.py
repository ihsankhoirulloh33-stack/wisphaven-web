"""Telegram views and actions for the player's single cosmetic badge slot."""
from engine import (
    BADGE_DISPLAY, active_badge_name, badge_name, blk, blocks, frame,
    html_escape, owned_badges, rej, reply,
)


def badge_code(name):
    return "".join(c for c in name.casefold() if c.isalnum())


def badge_from_code(st, code):
    # Canonical names take precedence. Preserve access to any known-to-player
    # older badge that does not yet have a stock description.
    for name in (*BADGE_DISPLAY, *owned_badges(st)):
        if badge_code(name) == code:
            return name
    return None


def badge_reply(body, tips=None):
    return [reply(frame("Badge", body, tips, icon="🏅"))]


def cmd_badge(st, args, tg):
    active = active_badge_name(st)
    inventory = [name for name in owned_badges(st) if name != active]
    entries = [
        (badge_name(name), [BADGE_DISPLAY.get(name, ("🏅", "Badge koleksi WispHaven."))[1]])
        for name in inventory
    ]
    body = blocks(
        blk("📌", "Badge aktif", [badge_name(active) if active else "Belum ada badge dipakai."]),
        blk("🏅", "Badge di inventori", entries or [
            "Tidak ada badge di inventori." if active else "Belum ada badge dimiliki."
        ]),
    )
    example = next((name for name in inventory if badge_code(name)
                    and badge_from_code(st, badge_code(name)) == name), None)
    tips = ("💡 Tips: pakai badge dengan <b>use %s</b>." % html_escape(badge_code(example))) if example else None
    return badge_reply(body, tips)


def use_badge(st, name, args):
    if len(args) != 1:
        return [reply(rej("Format: use <badge>", tips="💡 Tips: tulis nama badge tanpa spasi."))]
    if name not in owned_badges(st):
        return badge_reply(blk("⚠️", "Badge belum dimiliki", [badge_name(name)]),
                           "💡 Tips: lihat inventori dengan <b>badge</b>.")
    active = active_badge_name(st)
    if active:
        return badge_reply(blk("⚠️", "Masih ada badge aktif", ["%s masih dipakai." % badge_name(active)]),
                           "💡 Tips: lepas dulu dengan <b>revoke %s</b>." % html_escape(badge_code(active)))
    # The award list is the ownership ledger. Moving the item into the active
    # slot only changes its visibility in inventory, not the award history.
    st["active_badge"] = name
    return badge_reply(blk("✅", "Badge dipakai", [badge_name(name)]),
                       "💡 Tips: lihat badge yang kamu pakai dengan <b>profile</b>.")


def cmd_revoke(st, args, tg):
    if len(args) != 1:
        return [reply(rej("Format: revoke <badge>", tips="💡 Tips: tulis nama badge tanpa spasi."))]
    active = active_badge_name(st)
    if not active:
        return badge_reply(blk("⚠️", "Belum ada badge aktif"),
                           "💡 Tips: lihat inventori dengan <b>badge</b>.")
    if badge_from_code(st, args[0]) != active:
        return badge_reply(blk("⚠️", "Badge itu tidak sedang dipakai", ["%s masih dipakai." % badge_name(active)]),
                           "💡 Tips: lepas badge aktif dengan <b>revoke %s</b>." % html_escape(badge_code(active)))
    st["active_badge"] = None
    return badge_reply(blk("✅", "Badge dilepas", ["%s kembali ke inventori badge." % badge_name(active)]),
                       "💡 Tips: lihat badge yang bisa dipakai dengan <b>badge</b>.")
