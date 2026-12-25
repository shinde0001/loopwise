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

int main() {
    Mode m = Mode::stopped;
    std::string order;
    while (std::cin >> order) {
        std::cout << name_of(m) << "\n";
    }
    return 0;
}
