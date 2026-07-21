import AstalNetwork from "gi://AstalNetwork"
import Gtk from "gi://Gtk?version=4.0"

interface WifiPasswordDialogProps {
    visible: boolean
    accessPoint: AstalNetwork.AccessPoint | null
    onCancel: () => void
    onConnect: (password: string) => void
}

export default function WifiPasswordDialog({
    visible,
    accessPoint,
    onCancel,
    onConnect,
}: WifiPasswordDialogProps) {

    if (!accessPoint) {
        return <box visible={false} />
    }

        const buffer = new Gtk.EntryBuffer()

        return (

            <box
            visible={visible}
            orientation={Gtk.Orientation.VERTICAL}
            spacing={8}
            >
            <label
            label={`Connect to ${accessPoint.ssid}`}
            />

            <entry
            buffer={buffer}
            visibility={false}
            placeholderText="Password"
            />

            <box spacing={8}>
            <button onClicked={onCancel}>
            <label label="Cancel" />
            </button>

            <button
            onClicked={() => onConnect(buffer.text)}
            >
            <label label="Connect" />
            </button>
            </box>
            </box>




        )                   /*retun end*/
}
