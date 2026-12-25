#include <iostream>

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

void send_cabin(Panel& panel, int wind) {
    PanelLock lock(panel);
    if (wind > 50) {
        std::cout << "Too windy, the cabin stays\n";
        return;
    }
    std::cout << "Cabin sent\n";
}

int main() {
    Panel panel;
    send_cabin(panel, 70);
    send_cabin(panel, 20);
    std::cout << "Locked at the end: " << (panel.locked_ ? "yes" : "no") << "\n";
    return 0;
}
