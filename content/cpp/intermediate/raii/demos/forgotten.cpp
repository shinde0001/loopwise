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

void send_cabin(Panel& panel, int wind) {
    panel.lock();
    if (wind > 50) {
        std::cout << "Too windy, the cabin stays\n";
        return;
    }
    std::cout << "Cabin sent\n";
    panel.unlock();
}

int main() {
    Panel panel;
    send_cabin(panel, 70);
    std::cout << "Locked at the end: " << (panel.locked_ ? "yes" : "no") << "\n";
    return 0;
}
