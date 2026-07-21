import { Gtk } from "ags/gtk4"

type SectionProps = {
    position: "start" | "center" | "end"
    children?: JSX.Element
}

export default function Section({
    position,
    children,
}: SectionProps) {
    const align = {
        start: Gtk.Align.START,
        center: Gtk.Align.CENTER,
        end: Gtk.Align.END,
    }

    return (
        <box
        hexpand
        halign={align[position]}
        >
        {children}
        </box>
    )
}
