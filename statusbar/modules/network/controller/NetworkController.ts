import WifiService from "../services/WifiService"
import EthernetService from "../services/EthernetService"

class NetworkController {
    get wifi() {
        return WifiService
    }

    get ethernet() {
        return EthernetService
    }
}

export default new NetworkController()
