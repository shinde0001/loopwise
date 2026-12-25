#include <iostream>
#include <string>

enum class Mode { stopped, slow, normal };

std::string name_of(Mode m) {
    switch (m) {
        case Mode::stopped: return "stopped";
        case Mode::slow: return "slow";
        case Mode::normal: return "normal";
    }
    return "unknown";
}

Mode faster(Mode m) {
    switch (m) {
        case Mode::stopped: return Mode::slow;
        case Mode::slow: return Mode::normal;
        case Mode::normal: return Mode::normal;
    }
    return m;
}

Mode slower(Mode m) {
    switch (m) {
        case Mode::stopped: return Mode::stopped;
        case Mode::slow: return Mode::stopped;
        case Mode::normal: return Mode::slow;
    }
    return m;
}

int main() {
    Mode m = Mode::stopped;
    std::string order;
    while (std::cin >> order) {
        if (order == "up") {
            m = faster(m);
        } else if (order == "down") {
            m = slower(m);
        } else if (order == "stop") {
            m = Mode::stopped;
        }
        std::cout << name_of(m) << "\n";
    }
    return 0;
}
