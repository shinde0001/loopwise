#include <iostream>
#include <string>

struct Panel {
    bool locked_ = false;
    void lock() {
        locked_ = true;
        std::cout << "Panel locked\n";
    }
    void unlock() {
        locked_ = false;
        std::cout << "Panel unlocked\n";
    }
};

class PanelLock {
public:
    explicit PanelLock(Panel& panel) : panel_(panel) {
        panel_.lock();
    }
    ~PanelLock() {
        panel_.unlock();
    }
    PanelLock(const PanelLock&) = delete;
    PanelLock& operator=(const PanelLock&) = delete;

private:
    Panel& panel_;
};

void send_cabin(Panel& panel, int wind, const std::string& doors) {
    PanelLock lock(panel);
    if (wind > 50) {
        std::cout << "Too windy\n";
        return;
    }
    if (doors != "closed") {
        std::cout << "Doors not closed\n";
        return;
    }
    std::cout << "Cabin sent\n";
}

int main() {
    Panel panel;
    int wind = 0;
    std::string doors;
    while (std::cin >> wind >> doors) {
        send_cabin(panel, wind, doors);
    }
    std::cout << "Locked at the end: " << (panel.locked_ ? "yes" : "no") << "\n";
    return 0;
}
