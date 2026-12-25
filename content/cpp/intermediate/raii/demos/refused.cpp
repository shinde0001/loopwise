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

int main() {
    Panel panel;
    PanelLock first(panel);
    PanelLock second = first;
    std::cout << "Working\n";
    return 0;
}
